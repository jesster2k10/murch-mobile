import React, {useState} from 'react'
import {SafeAreaView} from 'react-native'
import styled from 'styled-components/native'
import {TagCollection, Button, Fade} from 'components'
import {isEmpty} from 'lodash'
import {CreateCommentMutation} from 'mutations'
import {CommentsList_listing} from 'generated/CommentsList_listing.graphql'

interface CommentComposerProps {
  listing: CommentsList_listing
}

const QUICK_REPLIES = ['What size is it?', 'Where do you ship to?']

const CommentComposer = ({listing}: CommentComposerProps) => {
  const [comment, setComment] = useState('')
  const [quickRepliesVisible, setQuickRepliesVisible] = useState(true)
  const onChangeCommentText = (text: string) => {
    if (!isEmpty(text)) {
      setComment(text)
      setQuickRepliesVisible(false)
    } else {
      setComment(text)
      setQuickRepliesVisible(true)
    }
  }
  const setQuickReplyComment = (reply: string) => {
    setQuickRepliesVisible(false)
    setComment(reply)
  }
  const [commit, {loading}] = CreateCommentMutation.useCommit()
  const createComment = () => {
    commit({
      commentableType: 'Listing',
      commentableId: listing?.id,
      content: comment,
    })
    setComment('')
    setQuickRepliesVisible(true)
  }
  const sendVisible = !isEmpty(comment) || loading

  return (
    <SafeAreaView>
      <Composer>
        <Fade visible={quickRepliesVisible} direction="cross">
          <QuickReplies>
            <TagCollection
              theme="monochrome"
              scrollable
              tags={QUICK_REPLIES}
              onTagPress={setQuickReplyComment}
              showsHorizontalScrollIndicator={false}
            />
          </QuickReplies>
        </Fade>
        <InputContainer>
          <Input
            placeholder="Add a comment"
            value={comment}
            onChangeText={onChangeCommentText}
          />
          <Fade visible={sendVisible}>
            <Button
              size="small"
              theme="light"
              style={{padding: 0, backgroundColor: 'transparent'}}
              onPress={createComment}
              loading={loading}>
              Send
            </Button>
          </Fade>
        </InputContainer>
      </Composer>
    </SafeAreaView>
  )
}

const Composer = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
  ${({theme}) => theme.borderTop};
`

const QuickReplies = styled.View`
  margin-bottom: 5px;
`

const Input = styled.TextInput`
  ${({theme}) => theme.fontStyles.small}
  width: 100%;
  flex: 1;
`

const InputContainer = styled.View`
  flex-direction: row;
`

export default CommentComposer
