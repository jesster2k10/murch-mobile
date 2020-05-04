import React, {useEffect, useState} from 'react'
import {BottomCard, Form} from 'components'
import {Formik} from 'formik'
import api from 'services/api'
import styled from 'styled-components/native'

const CreateVariationScreen = () => {
  const [options, setOptions] = useState<ApiOption[]>([])
  const [, setLoading] = useState(false)
  const [, setError] = useState(false)
  const initialValues = {
    optionId: undefined,
  }

  useEffect(() => {
    setLoading(true)
    api
      .get('/options')
      .then(({data}) => setOptions(data.options))
      .catch((err) => setError(err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Container>
      <BottomCard title="Create Variation">
        <Formik initialValues={initialValues} onSubmit={console.log}>
          <Form>
            <Form.PickerRow
              name="optionId"
              title="Option"
              items={options.map((option) => ({
                label: option.display_name || option.name,
                value: option.id,
              }))}
            />
          </Form>
        </Formik>
      </BottomCard>
    </Container>
  )
}

const Container = styled.View`
  height: ${({theme}) => theme.screenHeight}px;
  justify-content: flex-end;
  background-color: transparent;
`

export default CreateVariationScreen
