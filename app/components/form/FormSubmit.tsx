import React from 'react'
import {useFormikContext} from 'formik'
import styled from 'styled-components/native'
import {ButtonProps, Button} from '../buttons'

type FormSubmitProps = {title: String; bottomSpacing?: number} & Partial<
  ButtonProps
>

const FormSubmit = ({
  title,
  size = 'small',
  theme = 'monochrome-bordered',
  bottomSpacing = 0,
  onPress,
  disabled = false,
  ...props
}: FormSubmitProps) => {
  const {handleSubmit, isValid} = useFormikContext()
  return (
    <Footer bottomSpacing={bottomSpacing}>
      <Button
        {...props}
        disabled={!isValid ?? disabled}
        size={size}
        theme={theme}
        onPress={onPress || handleSubmit}>
        {title}
      </Button>
    </Footer>
  )
}

const Footer = styled.View<any>`
  padding: 0 ${({theme}) => theme.containerPadding}px;
  margin-top: 10px;
  margin-bottom: ${({bottomSpacing}) => bottomSpacing}px;
`

export default FormSubmit
