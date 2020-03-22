import {useState, useCallback} from 'react'
import Uploader, {File} from './uploader'

export type UploadStatus =
  | 'idle'
  | 'uploading'
  | 'cancelled'
  | 'failure'
  | 'completed'
export type UploadResponse = {
  signedId: string
  id: string
}
export type UploadFn = (file: File) => void
export type UploadVars = {
  status: UploadStatus
  error?: Error
  data?: UploadResponse
  progress: number
}

function useUpload(): [UploadFn, UploadVars] {
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [error, setError] = useState<Error>()
  const [data, setData] = useState<UploadResponse>()
  const [progress, setProgress] = useState(0)
  const upload = useCallback(async (file: File) => {
    setStatus('uploading')

    try {
      const uploader = new Uploader(file, setProgress)
      const response = await uploader.upload()
      setData(response)
      setStatus('completed')
    } catch (err) {
      setStatus('failure')
      setError(err)
    }
  }, [])

  return [upload, {status, error, data, progress}]
}

export default useUpload
