import React from 'react'
import {FormGroup, FormGroupProps} from 'components/form/FormGroup'

type SectionProps = Omit<FormGroupProps, 'error'>

const Section = (props: SectionProps) => <FormGroup {...props} />

export default Section
