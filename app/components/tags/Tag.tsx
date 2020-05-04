import React from 'react'
import styled from 'styled-components/native'
import {
  TouchableWithoutFeedback,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
} from 'react-native'
import colors from 'theme/colors'
import Icon from 'react-native-vector-icons/Ionicons'
import {fonts} from 'theme/fonts'
import {ButtonTheme, buttonThemes, darkButtonThemes} from 'theme/styles'
import {rfs} from 'theme/rfs'
import {useColorScheme} from 'react-native-appearance'

export interface TagProps {
  title: string
  color?: string
  background?: string
  onPress?: (tag: string) => void
  small?: boolean
  canBeDeleted?: boolean
  style?: StyleProp<ViewStyle>
  theme?: ButtonTheme
}

const Tag: React.FunctionComponent<TagProps> = ({
  title,
  color = colors.danger,
  background = colors.dangerBackground,
  onPress,
  small = true,
  canBeDeleted = false,
  style,
  theme,
}: TagProps) => {
  const Root = onPress ? TouchableOpacity : TouchableWithoutFeedback
  const iconStyle = {
    paddingRight: 10,
  }
  const scheme = useColorScheme()
  const themes = scheme === 'dark' ? darkButtonThemes : buttonThemes
  let additionalStyles = {}
  if (theme === 'monochrome' && scheme === 'light') {
    additionalStyles = {
      borderWidth: 0.5,
      borderRadius: 5,
      borderColor: colors.extraLightGray,
    }
  }
  return (
    <>
      <Root onPress={onPress ? () => onPress(title) : undefined}>
        <Container
          backgroundColor={theme ? themes[theme].background : background}
          small={small}
          style={[style, additionalStyles]}>
          <Title style={{color: theme ? themes[theme].color : color}}>
            {title}
          </Title>
          {canBeDeleted ? (
            <Icon name="ios-close" color={color} size={16} style={iconStyle} />
          ) : null}
        </Container>
      </Root>
    </>
  )
}

const Container = styled.View<{backgroundColor: string; small?: boolean}>`
  border-radius: 5px;
  background-color: ${(props): string => props.backgroundColor};
  margin-bottom: 5px;
  margin-right: 5px;
  flex-direction: row;
  align-items: center;
  padding: ${(props) => (props.small ? '5.5px' : '10px')};
`

const Title = styled.Text`
  ${fonts.medium}
  font-weight: 600;
  font-size: ${rfs(11)}px;
  color: white;
`

export default Tag
