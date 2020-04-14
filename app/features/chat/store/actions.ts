import {createAction} from '@reduxjs/toolkit'
import {UploadResponse} from 'services/upload/useUpload'

export default {
  uploadAttachments: {
    request: createAction<any[]>('chat/uploadAttachmentsRequest'),
    success: createAction<UploadResponse[]>('chat/uploadAttachmentsSuccess'),
    failure: createAction('chat/uploadAttachmentsFailure'),
  },
}
