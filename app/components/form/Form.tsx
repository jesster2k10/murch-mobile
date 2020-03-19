import React, {Component} from 'react'
import {View, ViewProps} from 'react-native'
import {
  withNextInputAutoFocusForm,
  handleTextInput,
  makeInputGreatAgainProps,
} from 'react-native-formik'
import {FormGroup} from './FormGroup'
import InputRow, {InputRowProps} from './input/InputRow'
import SwitchRow, {SwitchRowProps} from './input/SwitchRow'
import SuggestionsInput, {SuggestionsInputProps} from './input/SuggestionsInput'
import TextRow from './input/TextRow'
import FormSubmit from './FormSubmit'
import CheckRow, {CheckRowProps} from './input/CheckRow'
import FormErrorMessages from './FormErrorMessages'
import PickerRow, {PickerRowProps} from './input/PickerRow'

const FormComponent = withNextInputAutoFocusForm(View)

function connected<T>(
  component: React.ComponentType<Partial<T>>,
): React.ComponentType<
  Partial<T> & Omit<makeInputGreatAgainProps, 'type' | 'error'>
> {
  return handleTextInput(component) as any
}

export class Form extends Component<ViewProps> {
  public static Submit = FormSubmit
  public static ErrorMessages = FormErrorMessages

  public static CheckRow = connected<CheckRowProps>(CheckRow as any)
  public static InputRow = connected<InputRowProps>(InputRow)
  public static SwitchRow = connected<SwitchRowProps>(SwitchRow)
  public static PickerRow = connected<PickerRowProps>(PickerRow)
  public static SuggestionsInput = connected<SuggestionsInputProps>(
    SuggestionsInput as any,
  )

  public static TextRow = TextRow
  public static Group = FormGroup

  render() {
    return <FormComponent {...this.props} />
  }
}
