import React, {useState, useEffect} from 'react'
import {BottomCard, Form} from 'components'
import {Formik} from 'formik'
import styled from 'styled-components/native'
import api from 'store/api'

const CreateVariationScreen = () => {
  const [options, setOptions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const initialValues = {
    optionId: undefined,
  }

  useEffect(() => {
    api
      .get('/options')
      .then(({data}) => setOptions(data.options))
      .catch(err => setError(err))
  }, [])

  console.log(options)

  return (
    <Container>
      <BottomCard title="Create Variation">
        <Formik initialValues={initialValues}>
          <Form>
            <Form.PickerRow
              name="optionId"
              title="Option"
              items={options.map(option => ({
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
