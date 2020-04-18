import React, {Component} from 'react'
import {View, ViewProps} from 'react-native'
import {
  withNextInputAutoFocusForm,
  handleTextInput,
  makeInputGreatAgainProps,
  withFormik,
  withFormikControl,
} from 'react-native-formik'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {ThemeContext} from 'styled-components'
import {FormGroup} from './FormGroup'
import InputRow, {InputRowProps} from './input/InputRow'
import SwitchRow, {SwitchRowProps} from './input/SwitchRow'
import SuggestionsInput, {SuggestionsInputProps} from './input/SuggestionsInput'
import TextRow from './input/TextRow'
import FormSubmit from './FormSubmit'
import CheckRow, {CheckRowProps} from './input/CheckRow'
import FormErrorMessages from './FormErrorMessages'
import PickerRow, {PickerRowProps} from './input/PickerRow'
import MoneyRow from './input/MoneyRow'
import FormSubmitHeader from './FormSubmitHeader'
import FormConfirmHeader from './FormConfirmHeader'
import DatePickerRow, {DatePickerRowProps} from './input/DatePickerRow'
import TagInputRow from './input/TagInputRow'
import SliderRow from './input/SliderRow'

const FormComponent = withNextInputAutoFocusForm(View)

function connected<T>(
  component: React.ComponentType<T>,
): React.ComponentType<
  Partial<T> & Omit<makeInputGreatAgainProps, 'type' | 'error' | 'touched'>
> {
  return handleTextInput(component) as any
}

function connectedControl<T>(
  component: React.ComponentType<T>,
): React.ComponentType<
  Partial<T> & Omit<makeInputGreatAgainProps, 'type' | 'error' | 'touched'>
> {
  return withFormikControl(component) as any
}

type FormProps = ViewProps & {
  backgroundStyle?: 'grouped' | 'plain'
  scrollable?: boolean
}

export class Form extends Component<FormProps> {
  public static CheckRow = connected<CheckRowProps>(CheckRow as any)
  public static InputRow = connected<InputRowProps>(InputRow)
  public static MoneyRow = withFormik(MoneyRow)
  public static SwitchRow = connected<SwitchRowProps>(SwitchRow)
  public static PickerRow = connected<PickerRowProps>(PickerRow)
  public static DatePickerRow = connectedControl<DatePickerRowProps>(
    DatePickerRow,
  )
  public static SuggestionsInput = connected<SuggestionsInputProps>(
    SuggestionsInput as any,
  )
  public static TagInputRow = withFormik(TagInputRow)
  public static SliderRow = withFormik(SliderRow)

  public static TextRow = TextRow
  public static Group = FormGroup
  public static SubmitHeader = FormSubmitHeader
  public static ConfirmHeader = FormConfirmHeader
  public static Submit = FormSubmit
  public static ErrorMessages = FormErrorMessages

  render() {
    const {scrollable = true, style, backgroundStyle = 'plain'} = this.props
    const contentStyle = scrollable && {
      ...ifIphoneX(
        {
          paddingBottom: 25,
        },
        {},
      ),
    }
    const Container = scrollable ? KeyboardAwareScrollView : View
    return (
      <ThemeContext.Consumer>
        {(theme) => {
          const backgroundColor =
            backgroundStyle === 'plain' ? theme.background : theme.backgroundAlt
          return (
            <Container
              contentContainerStyle={[contentStyle, {backgroundColor}]}
              style={[style, {backgroundColor}]}>
              <FormComponent {...this.props} />
            </Container>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}
