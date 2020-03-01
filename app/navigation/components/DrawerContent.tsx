import React from 'react'
import {
  DrawerContentComponentProps,
  DrawerContentOptions,
} from '@react-navigation/drawer'
import styled from 'styled-components/native'
import {Bold} from 'components'
import DrawerItem from './DrawerItem'
import {drawerItems} from '../../lib/static/drawer'

const DrawerContent = ({
  navigation,
}: DrawerContentComponentProps<DrawerContentOptions>) => {
  return (
    <Drawer>
      <SafeArea>
        <Header>
          <Username>jesseonol</Username>
        </Header>
        <Items>
          {drawerItems.map(item => (
            <DrawerItem
              onPress={() => {
                navigation.navigate(item.route)
              }}
              key={item.key}
              title={item.title}
              icon={item.icon}
            />
          ))}
        </Items>
      </SafeArea>
    </Drawer>
  )
}

const Drawer = styled.ScrollView`
  flex: 1;
  ${({theme}) => theme.borderLeft};
  padding: ${({theme}) => theme.containerPadding}px;
  height: ${({theme}) => theme.screenHeight}px;
`

const SafeArea = styled.SafeAreaView`
  flex: 1;
`

const Header = styled.View`
  ${({theme}) => theme.borderBottom};
  margin-bottom: 10;
  padding-bottom: 10;
  justify-content: flex-end;
  margin-left: -${({theme}) => theme.containerPadding}px;
  margin-right: -${({theme}) => theme.containerPadding}px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-top: 13.5px;
`

const Username = styled(Bold)`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Items = styled.View`
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  margin-left: -8px;
  margin-top: 10px;
  height: 100%;
`
export default DrawerContent
