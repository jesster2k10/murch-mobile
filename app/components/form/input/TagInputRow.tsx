import React, {useRef} from 'react'
import styled from 'styled-components/native'
import TagInput, {TagInputProps} from 'react-native-tag-input'
import {fonts, colors} from 'theme'
import {rfs} from 'utils/rfs'
import isEmpty from 'lodash/isEmpty'
import {TitleContainer, Title, Message} from './Base'
import {Whisper} from 'components/whisper'

export type TagInputRowProps = {
  placeholder?: string
  title?: string
  message?: string
  max?: number
} & Omit<TagInputProps<string>, 'labelExtractor'>

const TagInputRow = ({
  value,
  placeholder,
  title,
  message,
  onChangeText,
  onChange,
  max = 10,
  ...props
}: TagInputRowProps) => {
  const tagRef = useRef<any>()
  const inputStyle = {
    ...fonts.body,
    fontSize: rfs(12),
    width: '100%',
  }
  const handleTextChange = (text: string, submit: boolean = false) => {
    onChangeText(text)
    const lastTyped = text.charAt(text.length - 1)
    const parseWhen = [',', ' ', ';', '\n']
    const canSubmit = !isEmpty(text) && submit

    if ((parseWhen.indexOf(lastTyped) > -1 && !isEmpty(text)) || canSubmit) {
      if (!isEmpty(text) && value.length > max - 1) {
        Whisper.whisper(`Maximum ${max} items`)
        return
      }

      onChange([...value, text])
      onChangeText('')
      tagRef.current?.scrollToEnd()
    }
  }
  const tagTextStyle = {
    ...fonts.small,
    fontSize: rfs(11),
  }
  const tagContainerStyle = {
    height: 30,
    marginBottom: 10,
    marginTop: -5,
  }
  return (
    <Container>
      <Content>
        {title && (
          <TitleContainer>
            <Title>{title}</Title>
          </TitleContainer>
        )}
        <TagInput
          {...props}
          ref={tagRef}
          value={value}
          onChange={onChange}
          onChangeText={handleTextChange}
          labelExtractor={tag => tag}
          inputProps={{
            placeholder,
            placeholderTextColor: colors.placeholder,
            style: inputStyle,
            returnKeyLabel: 'next',
            returnKeyType: 'next',
            onSubmitEditing: e => handleTextChange(e.nativeEvent.text, true),
          }}
          tagTextStyle={tagTextStyle}
          tagContainerStyle={tagContainerStyle}
          scrollViewProps={{
            horizontal: true,
            showsHorizontalScrollIndicator: false,
          }}
        />
      </Content>
      {message && (
        <MessageContainer>
          <Message>{message}</Message>
        </MessageContainer>
      )}
    </Container>
  )
}

const Container = styled.View`
  flex-direction: column;
  justify-content: center;
  margin-bottom: 5px;
`

const MessageContainer = styled.View`
  margin-top: 25px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

const Content = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  ${({theme}) => theme.borderBottom}
  margin-bottom: -15px;
`

export default TagInputRow
