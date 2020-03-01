import React from 'react'
import {View, TouchableOpacity, StyleSheet} from 'react-native'
import {Body} from 'components/typography'
import {themeStyles} from 'theme/styles'
import {IconButton} from 'components/buttons'
import {rfs} from 'utils/rfs'

interface DrawerItemProps {
  title: string
  icon?: {icon: string; type?: string}
  onPress: () => void
}

const DrawerItem: React.FC<DrawerItemProps> = ({
  title,
  onPress,
  icon,
}: DrawerItemProps) => (
  <TouchableOpacity onPress={onPress}>
    <View style={styles.container}>
      {icon ? (
        <IconButton
          icon={icon.icon}
          type={icon.type as any}
          size={20}
          style={styles.icon}
        />
      ) : null}
      <Body style={[styles.title, icon && styles.titleIcon]}>{title}</Body>
    </View>
  </TouchableOpacity>
)

// TODO: convert to styled components
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    marginBottom: 15,
    paddingBottom: 10,
    ...themeStyles.borderBottom,
  },
  title: {
    marginLeft: 6,
    fontSize: rfs(11),
  },
  titleIcon: {
    marginLeft: 5,
  },
  icon: {
    marginBottom: 2.5,
  },
})

export default DrawerItem
