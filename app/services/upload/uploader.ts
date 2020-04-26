/* eslint-disable no-useless-constructor */
import {Buffer} from 'buffer'
import {CreateUploadMutation} from 'mutations'
import FetchBlob, {StatefulPromise, FetchBlobResponse} from 'rn-fetch-blob'
import {lookup} from 'react-native-mime-types'

export interface File {
  fileName?: string
  fileSize: number
  type?: string
  uri: string
  path?: string
  data: string
}

interface DirectUpload {
  blobId: string
  headers: any
  signedBlobId: string
  url: string
}

type ProgressHandler = (progress: number) => void

class Uploader {
  private task: StatefulPromise<FetchBlobResponse>

  public constructor(
    protected readonly file: File,
    protected readonly progressHandler?: ProgressHandler,
    protected readonly pathPrefix = 'images',
  ) {
    this.file = file
    this.progressHandler = progressHandler
    this.pathPrefix = pathPrefix
  }

  private get filePath() {
    const {uri} = this.file
    return uri.replace('file://', '')
  }

  public async upload() {
    const checksum = await this.calculateChecksum()
    const stats = await FetchBlob.fs.stat(this.filePath)
    const upload = await CreateUploadMutation.commit({
      filename: stats.filename,
      byteSize: stats.size,
      contentType: this.file.type || lookup(stats.type) || 'image/jpeg',
      checksum,
    })
    console.log(upload)
    if (!upload || !upload.createDirectUpload) {
      throw new Error()
    }
    const {directUpload} = upload.createDirectUpload
    await this.performUpload(this.file, directUpload)

    return {
      signedId: directUpload.signedBlobId,
      id: directUpload.blobId,
    }
  }

  public async cancel() {
    if (!this.task) {
      return
    }

    this.task.cancel()
  }

  private async calculateChecksum(): Promise<string> {
    const hash = await FetchBlob.fs.hash(this.filePath, 'md5')
    return Buffer.from(hash, 'hex').toString('base64')
  }

  private async performUpload(file: File, directUpload: DirectUpload) {
    return new Promise((resolve, reject) => {
      this.task = FetchBlob.fetch(
        'PUT',
        directUpload.url,
        JSON.parse(directUpload.headers),
        FetchBlob.wrap(this.filePath),
      )
      this.task
        .uploadProgress({interval: 250}, (sent, total) => {
          const progress = (sent / total) * 100
          if (this.progressHandler) {
            this.progressHandler(progress)
          }
        })
        .then((response) => {
          const {status} = response.info()
          if (status >= 200 && status < 400) {
            return resolve()
          } else {
            console.log('Upload failure', response.json())
            console.log('Upload failure', response.info())
            return reject()
          }
        })
        .catch((error) => {
          console.log('Upload failure', error)
          return reject(error)
        })
    })
  }
}

export default Uploader
