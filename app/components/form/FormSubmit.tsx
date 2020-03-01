import React from 'react'
import {useFormikContext} from 'formik'
import styled from 'styled-components/native'
import {ButtonProps, Button} from '../buttons'

type FormSubmitProps = {title: String} & Omit<ButtonProps, 'onPress'>

const FormSubmit = ({
  title,
  size = 'small',
  theme = 'monochrome-bordered',
  ...props
}: FormSubmitProps) => {
  const {handleSubmit, isValid} = useFormikContext()
  return (
    <Footer>
      <Button
        {...props}
        disabled={!isValid}
        size={size}
        theme={theme}
        onPress={handleSubmit}>
        {title}
      </Button>
    </Footer>
  )
}

const Footer = styled.View`
  padding: 0 ${({theme}) => theme.containerPadding}px;
  margin-top: 10px;
`

export default FormSubmit
