import styled from 'styled-components/native'
import {Form} from 'components'

const Section = styled(Form.Group)`
  margin-top: 15px;
  ${({theme}) => theme.borderTop};
  ${({theme}) => theme.borderBottom};
`

export default Section
