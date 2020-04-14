import React, {memo} from 'react'
import {AddImageGrid} from 'components'
import styled from 'styled-components/native'
import {UploadFn} from 'services/upload/useMultiUpload'
import {UploadStatus} from 'services/upload/useUpload'

interface AttachmentsProps {
  attachmentCount: number
  uploadAttachment: UploadFn
  uploadProgress: (index: number) => number
  uploadStatus: (index: number) => UploadStatus
  onChangeUri: (position: number, uri?: string) => void
  onRemoveAttachment: (position: number) => void
  uris: Record<number, string | undefined>
}

const Attachments = ({
  attachmentCount,
  uploadAttachment,
  uploadProgress,
  uploadStatus,
  onChangeUri,
  onRemoveAttachment,
  uris,
}: AttachmentsProps) => {
  return (
    <Container>
      <AddImageGrid
        itemSize={70}
        iconSize={18}
        display="carousel"
        count={attachmentCount}
        onChangeUri={onChangeUri}
        onRemove={onRemoveAttachment}
        uriExtractor={position => uris[position]}
        uploadStatus={uploadStatus}
        progress={uploadProgress}
        onAdd={uploadAttachment}
        pickerOptions={{
          title: 'Select a Photo or Video to Send',
          mediaType: 'mixed',
          durationLimit: 30,
        }}
      />
    </Container>
  )
}

const Container = styled.View`
  margin-bottom: -15;
  margin-top: 5px;
`

export default memo(Attachments)
