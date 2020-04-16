import React, {useRef, useCallback} from 'react'
import styled from 'styled-components/native'
import TagInput, {TagInputProps} from 'react-native-tag-input'
import {fonts, colors} from 'theme'
import {FormikProps} from 'formik'
import {rfs} from 'utils/rfs'
import isEmpty from 'lodash/isEmpty'
import {Whisper} from 'components/whisper'
import get from 'lodash/get'
import {TitleContainer, Title, Message} from './Base'

export type TagInputRowProps = {
  placeholder?: string
  title?: string
  message?: string
  max?: number
  formik?: FormikProps<any>
  name?: string
} & Partial<TagInputProps<string>>

const TagInputRow = ({
  value = [],
  placeholder,
  title,
  message,
  onChangeText,
  onChange,
  max = 10,
  name,
  formik,
  text,
  ...props
}: TagInputRowProps) => {
  const textKey = `__${name}_text`
  const tagRef = useRef<any>()
  const inputStyle = {
    ...fonts.body,
    fontSize: rfs(12),
    width: '100%',
    minHeight: 50,
  }
  const tags = formik && name ? get(formik.values, name, '') : value
  const tagText = formik ? get(formik.values, textKey, text) : text

  const onTextChange = useCallback(
    (text: string) => {
      if (formik) {
        formik.setFieldValue(textKey, text)
      } else if (onChangeText) {
        onChangeText(text)
      }
    },
    [formik, onChangeText, textKey],
  )

  const handleChange = useCallback(
    (values: readonly string[]) => {
      if (formik && name) {
        formik.setFieldValue(name, values)
      } else if (onChange) {
        onChange(values)
      }
    },
    [formik, onChange, textKey],
  )

  const handleTextChange = useCallback(
    (text: string, submit: boolean = false) => {
      onTextChange(text)

      const lastTyped = text.charAt(text.length - 1)
      const parseWhen = [',', ' ', ';', '\n']
      const canSubmit = !isEmpty(text) && submit

      if ((parseWhen.indexOf(lastTyped) > -1 && !isEmpty(text)) || canSubmit) {
        if (!isEmpty(text) && tags.length > max - 1) {
          Whisper.whistle(`Maximum ${max} items`, {theme: 'error'})
          return
        }

        handleChange([...tags, text])
        onTextChange('')
        tagRef.current?.scrollToEnd()
      }
    },
    [name, formik, onChangeText],
  )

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
    <>
      <Content>
        {title && (
          <TitleContainer>
            <Title>{title}</Title>
          </TitleContainer>
        )}
      </Content>
      <TagInput
        {...props}
        ref={tagRef}
        value={tags}
        text={tagText}
        onChange={handleChange}
        onChangeText={handleTextChange}
        labelExtractor={(tag) => tag}
        inputProps={{
          placeholder,
          placeholderTextColor: colors.placeholder,
          style: inputStyle,
          returnKeyLabel: 'next',
          returnKeyType: 'next',
          onSubmitEditing: (e) => handleTextChange(e.nativeEvent.text, true),
        }}
        tagTextStyle={tagTextStyle}
        tagContainerStyle={tagContainerStyle}
        scrollViewProps={{
          horizontal: true,
          showsHorizontalScrollIndicator: false,
        }}
        style={{minHeight: 50}}
      />
      {message && (
        <MessageContainer>
          <Message>{message}</Message>
        </MessageContainer>
      )}
    </>
  )
  return (
    <Container>
      <Content>
        {title && (
          <TitleContainer>
            <Title>{title}</Title>
          </TitleContainer>
        )}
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
  margin-top: 10px;
`

const MessageContainer = styled.View`
  margin-top: 25px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

const Content = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

const Tags = styled.View`
  ${({theme}) => theme.borderBottom}
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

export default TagInputRow
