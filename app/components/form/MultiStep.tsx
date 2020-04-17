import React from 'react'
import {View, StyleSheet} from 'react-native'
import {FadeDirection, Fade} from 'components/animation/Fade'
import {FormikConfig, Formik, FormikProps} from 'formik'
import {Container} from 'components/layout'
import styled from 'styled-components/native'
import get from 'lodash/get'
import isEmpty from 'lodash/isEmpty'
import {IconButton} from 'components/buttons'
import {Small} from 'components/typography'
import StepIndicator from 'react-native-step-indicator'
import {useNavigation} from '@react-navigation/native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {colors, fontFamilies} from 'theme'
import {useNavigationStyles} from 'hooks'
import {Form} from './Form'

export interface Step<T> {
  key: string
  title: string
  description?: string
  component: React.ReactNode
  requiredFields?: string[]
  showToolbar?: boolean
}

export type MultiStepProps<T> = {
  onChangePage: (page: number, value?: T | any) => void
  onSubmit: (values: T) => void
  PageComponent?: any
  steps: Step<T>[]
  page: number
  errors?: string[]
  loading?: boolean
  loadingDisplay?: 'cover-screen' | 'discrete'
  animationType?: 'fade' | 'scroll'
  animate?: boolean
  useNativeDriver?: boolean
  title?: string
  fadeDirection?: FadeDirection
} & Partial<FormikConfig<T>>

function MultiStep<T>({
  page,
  steps = [],
  onChangePage,
  onSubmit,
  PageComponent = View,
  animationType = 'fade',
  fadeDirection = 'right',
  ...props
}: MultiStepProps<T>) {
  const {headerStyle} = useNavigationStyles()
  const isLastPage = page === steps.length - 1
  const currentStep = steps[page]
  const toolbarVisible = currentStep?.showToolbar || true
  const nextIcon = isLastPage ? 'check' : 'arrow-right'
  const {setOptions} = useNavigation()
  const handleBack = () => {
    if (page > 0) {
      onChangePage(page - 1)
    }
  }
  const handleSubmit = (values: T) => {
    if (!isLastPage) {
      onChangePage(page + 1, values)
    } else {
      onSubmit(values)
    }
  }
  const isValid = ({errors, values, touched}: FormikProps<T>) => {
    const step = steps[page]
    if (step && step.requiredFields) {
      return (
        touched &&
        step.requiredFields.every(
          (field) => !get(errors, field) && get(values, field),
        )
      )
    }

    return touched && isEmpty(errors)
  }
  setOptions({
    headerStyle: {
      ...StyleSheet.flatten(headerStyle),
      borderBottomWidth: 0,
    },
  })

  return (
    <Container>
      <Formik {...props} onSubmit={handleSubmit}>
        {(childProps) => {
          const valid = isValid(childProps)
          return (
            <PageComponent {...props} style={{flex: 1}}>
              <Header>
                <StepIndicator
                  customStyles={stepIndicatorStyles}
                  currentPosition={page}
                  labels={steps.map((step) => step.title)}
                  stepCount={steps.length}
                />
              </Header>
              <Children>
                {animationType === 'fade' &&
                  steps.map((step, index) => {
                    const visible = index === page
                    return (
                      <Child
                        visible={visible}
                        key={step.key}
                        direction={fadeDirection}>
                        <KeyboardAwareScrollView>
                          {React.isValidElement(step.component) &&
                            React.cloneElement(
                              step.component as any,
                              childProps,
                            )}
                        </KeyboardAwareScrollView>
                      </Child>
                    )
                  })}
              </Children>
              {toolbarVisible && (
                <Toolbar>
                  {page > 0 ? (
                    <BackButton
                      type="feather"
                      icon="arrow-left"
                      onPress={handleBack}
                    />
                  ) : (
                    <View />
                  )}
                  {valid ? (
                    <NextButton
                      type="feather"
                      icon={nextIcon}
                      onPress={() => handleSubmit(childProps.values)}
                    />
                  ) : (
                    <Message>
                      {childProps.touched ? 'Check for errors' : ''}
                    </Message>
                  )}
                </Toolbar>
              )}
            </PageComponent>
          )
        }}
      </Formik>
    </Container>
  )
}

const Children = styled(Form)`
  flex: 1;
  margin-bottom: 35px;
`

const Child = styled(Fade)`
  background-color: ${({theme}) => theme.background};
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
`

const Header = styled.View`
  padding-top: 10px;
  padding-bottom: 15px;
  ${({theme}) => theme.borderBottom}
`

const Toolbar = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-bottom: ${({theme}) => theme.ifIphoneX(44, 24)}px;
  left: 0;
  bottom: 0;
  right: 0;
  background-color: ${({theme}) => theme.background};
  ${({theme}) => theme.borderTop}
`

const BackButton = styled(IconButton)`
  font-size: ${({theme}) => theme.rfs(15)}px;
`

const NextButton = styled(BackButton)``

const Message = styled(Small)`
  color: grey;
`

const stepIndicatorStyles = {
  stepIndicatorSize: 20,
  currentStepIndicatorSize: 25,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: colors.headings,
  stepStrokeWidth: 3,
  stepStrokeFinishedColor: colors.headings,
  stepStrokeUnFinishedColor: '#dedede',
  separatorFinishedColor: colors.headings,
  separatorUnFinishedColor: '#dedede',
  stepIndicatorFinishedColor: colors.headings,
  stepIndicatorUnFinishedColor: '#ffffff',
  stepIndicatorCurrentColor: '#ffffff',
  stepIndicatorLabelFontSize: 0,
  currentStepIndicatorLabelFontSize: 0,
  stepIndicatorLabelCurrentColor: 'transparent',
  stepIndicatorLabelFinishedColor: 'transparent',
  stepIndicatorLabelUnFinishedColor: 'transparent',
  labelColor: '#999999',
  labelSize: 13,
  labelFontFamily: fontFamilies.regular,
  currentStepLabelColor: colors.headings,
}

export default MultiStep
