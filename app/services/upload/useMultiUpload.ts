import {useState, useCallback} from 'react'
import {UploadStatus, UploadResponse} from './useUpload'
import Uploader, {File} from './uploader'

export type UploadFn = (index: number, file: File) => void
type UploadVars = {
  status: Record<number, UploadStatus>
  error: Record<number, Error | undefined>
  data: Record<number, UploadResponse | undefined>
  progress: Record<number, number>
}

type Response = UploadResponse | undefined
type ResponseError = Error | undefined

const multi = <T>(count: number, value: T): Record<number, T> => {
  const status: Record<number, T> = {}
  for (let i = 0; i < count; i++) {
    status[i] = value
  }
  return status
}

function useMultiUpload(count: number): [UploadFn, UploadVars] {
  const [status, setStatus] = useState(multi(count, 'idle' as UploadStatus))
  const [error, setError] = useState(multi<ResponseError>(count, undefined))
  const [data, setData] = useState(multi<Response>(count, undefined))
  const [progress, setProgress] = useState(multi(count, 0))

  const updateStatus = (position: number, updated: UploadStatus) => {
    setStatus(statuses => ({...statuses, [position]: updated}))
  }

  const updateData = (position: number, updated: UploadResponse) => {
    setData(responses => ({...responses, [position]: updated}))
  }

  const updateError = (position: number, updated: Error) => {
    setError(errors => ({...errors, [position]: updated}))
  }

  const updateProgress = (position: number) => (updated: number) => {
    setProgress(progresses => ({...progresses, [position]: updated}))
  }

  const upload = useCallback(async (position: number, file: File) => {
    updateStatus(position, 'uploading')

    try {
      const uploader = new Uploader(file, updateProgress(position))
      const response = await uploader.upload()
      updateData(position, response)
      updateStatus(position, 'completed')
    } catch (err) {
      console.log(err)
      updateStatus(position, 'failure')
      updateError(position, err)
    }
  }, [])

  return [upload, {status, error, data, progress}]
}

export default useMultiUpload
