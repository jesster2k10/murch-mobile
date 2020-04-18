import React, {Component} from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {Animated, StyleSheet, LayoutChangeEvent} from 'react-native'
import Reanimated, {Value, call, onChange} from 'react-native-reanimated'
import {renderIconTabBar as tabBarRenderer} from 'components'
import {TabView} from 'react-native-tab-view'
import {metrics} from 'theme'
import {User_user} from 'generated/User_user.graphql'
import {User_viewer} from 'generated/User_viewer.graphql'
import UserListings from './UserListings'
import UserHeader from './UserHeader'
import UserFeedback from './UserFeedback'
import UserInfo from './UserInfo'
import UserLoader from './UserLoader'

interface UserProps {
  user?: User_user
  loading?: boolean
  viewer?: User_viewer
  retry?: any
  error?: any
}

const DEFAULT_HEADER_HEIGHT = 200

class User extends Component<UserProps> {
  state = {
    index: 0,
    scrollY: new Animated.Value(0),
    position: new Value(0),
    routes: [
      {key: 'feed', icon: 'grid'},
      {key: 'feedback', icon: 'star'},
      {key: 'info', icon: 'info'},
    ],
    headerHeight: DEFAULT_HEADER_HEIGHT,
  }

  private position = 0

  private get sceneProps() {
    const {user, retry, viewer = null} = this.props
    const {scrollY, headerHeight} = this.state
    return {
      user,
      retry,
      viewer,
      listProps: {
        onScroll: Animated.event(
          [{nativeEvent: {contentOffset: {y: scrollY}}}],
          {
            useNativeDriver: true,
          },
        ),
        contentContainerStyle: {
          paddingTop: headerHeight,
        },
        scrollEventThrottle: 6,
        animated: true,
        showsVerticalScrollIndicator: false,
      },
    }
  }

  private onIndexChange = (index: number) => {
    this.setState({index})
  }

  private onHeaderLayout = (event: LayoutChangeEvent) => {
    const {headerHeight} = this.state
    if (headerHeight === DEFAULT_HEADER_HEIGHT) {
      this.setState({
        headerHeight: event.nativeEvent.layout.height,
      })
    }
  }

  private renderScene = ({route: {key}, position}: any) => {
    this.position = position

    switch (key) {
      case 'feed':
        return <UserListings {...this.sceneProps} />
      case 'feedback':
        return <UserFeedback {...this.sceneProps} />
      case 'info':
        return <UserInfo {...this.sceneProps} />
      default:
        return null
    }
  }

  private renderTabBar = (props: any) => {
    const {user, viewer} = this.props
    const {scrollY, headerHeight} = this.state
    const headerTransalteY = scrollY.interpolate({
      inputRange: [0, headerHeight + 4],
      outputRange: [0, -(headerHeight - metrics.tabBarHeight)],
      extrapolateRight: 'clamp',
    })

    return (
      <Animated.View
        style={[styles.header, {transform: [{translateY: headerTransalteY}]}]}
        onLayout={this.onHeaderLayout}>
        <UserHeader user={user} viewer={viewer} />
        {tabBarRenderer(props)}
      </Animated.View>
    )
  }

  render() {
    const {routes, index, position} = this.state
    const {loading} = this.props

    if (loading) {
      return <UserLoader />
    }

    return (
      <>
        <TabView
          renderTabBar={this.renderTabBar}
          renderScene={this.renderScene}
          navigationState={{routes, index}}
          onIndexChange={this.onIndexChange}
          style={styles.tabView}
          position={position}
        />
        <Reanimated.Code
          exec={onChange(
            position,
            call([position], ([value]) => {
              const page = Math.round(value)
              if (this.position !== page) {
                // console.log('set scroll', page)
              }
            }),
          )}
        />
      </>
    )
  }
}

const styles = StyleSheet.create({
  scrollViewContent: {},
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  tabView: {
    flex: 1,
    position: 'relative',
  },
})

export default createFragmentContainer(User, {
  user: graphql`
    fragment User_user on User {
      id
      username
      ...UserHeader_user
      ...UserListings_user
      ...UserInfo_user
      ...UserFeedback_user
    }
  `,
  viewer: graphql`
    fragment User_viewer on User {
      id
      ...UserListings_viewer
    }
  `,
})
