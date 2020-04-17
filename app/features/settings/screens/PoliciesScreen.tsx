import React from 'react'
import {TextRow} from 'components'
import {useColorScheme} from 'react-native-appearance'
import {Container, Section} from '../components/Common'

const PoliciesScreen = () => {
  const scheme = useColorScheme()
  return (
    <Container scheme={scheme}>
      <Section first>
        <TextRow title="Safety and Protection" />
        <TextRow title="GDPR" />
        <TextRow title="Privacy Policy" />
        <TextRow title="Terms of Use" />
      </Section>
      <Section>
        <TextRow title="Acknowledgments" />
      </Section>
      <Section>
        <TextRow title="Contact Us" />
      </Section>
    </Container>
  )
}

export default PoliciesScreen
