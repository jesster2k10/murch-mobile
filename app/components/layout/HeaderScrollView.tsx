/* eslint-disable no-use-before-define */
import React, {PureComponent} from 'react'
import {
  View,
  ScrollView,
  Text,
  Animated,
  Dimensions,
  StyleProp,
  TextStyle,
  ViewStyle,
  NativeScrollEvent,
  NativeSyntheticEvent,
  LayoutChangeEvent,
  StyleSheet,
  TextInput,
  SafeAreaView,
} from 'react-native'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import {FadeDirection, Fade} from 'components/animation/Fade'
import {rfs} from 'utils/rfs'
import {fonts} from 'theme/fonts'
import {themeStyles} from 'theme/styles'
import {headerTitleStyle} from 'theme/navigation'
import {Small} from 'components/typography'

const {height} = Dimensions.get('window')
const SEARCH_BAR_HEIGHT = 40

const AnimatedSafeAreaView = Animated.createAnimatedComponent(SafeAreaView)

export interface HeaderScrollViewProps<T extends any> {
  title?: string
  collapsedTitle?: string
  showCollapsedTitle?: boolean
  titleStyle?: StyleProp<TextStyle>
  headlineStyle?: StyleProp<TextStyle>
  children?: React.ReactNode
  containerStyle?: StyleProp<ViewStyle>
  largeHeaderStyle?: any
  headerContainerStyle?: StyleProp<ViewStyle>
  headerComponentContainerStyle?: StyleProp<ViewStyle>
  extraTitleComponents?: React.ReactNode
  scrollContainerStyle?: StyleProp<ViewStyle>
  fadeDirection?: FadeDirection
  scrollViewProps?: T['props']
  showSearchComponent?: boolean
  searchBarHeight?: number
  ScrollComponent?: any
  prompt?: string
  onLargeTitleHeight?: (height: number) => void
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  theme?: 'bordered' | 'plain'
  headerLeft?: React.ReactNode
  headerRight?: React.ReactNode
}

export class HeaderScrollView<T extends any> extends PureComponent<
  HeaderScrollViewProps<T>
> {
  state = {
    headerHeight: 0,
    headerY: 0,
    largeTitleHeight: undefined,
    isHeaderScrolled: false,
    searchBarShrinking: false,
    searchBarFixed: false,
  }

  scrollAnimatedValue = new Animated.Value(0)

  componentDidMount = () => {
    const {showSearchComponent} = this.props
    if (showSearchComponent) {
      this.scrollAnimatedValue.addListener((value) => {
        const {searchBarFixed} = this.state
        const {searchBarHeight = SEARCH_BAR_HEIGHT} = this.props
        if (
          value.value < -(searchBarHeight + styles.searchContainer.marginTop) &&
          !searchBarFixed
        ) {
          this.setState({
            searchBarFixed: true,
            searchBarShrinking: false,
          })
        } else if (value.value > 0 && searchBarFixed) {
          this.setState({
            searchBarFixed: false,
            searchBarShrinking: true,
          })
        }
      })
    }
  }

  onLayout = (event: LayoutChangeEvent): void => {
    this.setState({
      headerHeight: event.nativeEvent.layout.height,
      headerY: event.nativeEvent.layout.y,
    })
  }

  onLargeTitleLayout = (event: LayoutChangeEvent) => {
    const {largeTitleHeight} = this.state
    const {searchBarHeight = 40, onLargeTitleHeight} = this.props
    if (!largeTitleHeight) {
      const lHeight = event.nativeEvent.layout.height - searchBarHeight + 15
      this.setState({
        largeTitleHeight: height,
      })
      if (onLargeTitleHeight) onLargeTitleHeight(lHeight)
    }
  }

  handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const {
      headerHeight,
      headerY,
      isHeaderScrolled: stateIsScrolled,
    } = this.state
    const {onScroll} = this.props
    const offset = event.nativeEvent.contentOffset.y
    const scrollHeaderOffset = headerHeight + headerY - 8
    const isHeaderScrolled = scrollHeaderOffset < offset

    if (!stateIsScrolled && isHeaderScrolled) {
      this.setState({
        isHeaderScrolled,
      })
    }

    if (stateIsScrolled && !isHeaderScrolled) {
      this.setState({
        isHeaderScrolled,
      })
    }

    if (onScroll) onScroll(event)
  }

  render() {
    const {
      children,
      title = '',
      collapsedTitle,
      showCollapsedTitle,
      titleStyle,
      containerStyle = {},
      headerContainerStyle = {},
      headerComponentContainerStyle = {},
      headlineStyle = {},
      scrollContainerStyle = {},
      fadeDirection,
      scrollViewProps = {},
      searchBarHeight = SEARCH_BAR_HEIGHT,
      showSearchComponent,
      ScrollComponent = ScrollView,
      theme,
      prompt,
      extraTitleComponents,
      headerLeft,
      largeHeaderStyle,
    } = this.props
    const {
      isHeaderScrolled,
      searchBarFixed,
      searchBarShrinking,
      largeTitleHeight: _largeTitleHeight,
    } = this.state

    const fontSize = titleStyle ? (titleStyle as any).fontSize : rfs(30)
    const titleStyles = {
      fontSize,
      lineHeight: fontSize * 1.2,
    }
    const estimatedLargeTitleHeight = titleStyles.lineHeight + ifIphoneX(50, 0)
    const largeTitleHeight = _largeTitleHeight || estimatedLargeTitleHeight
    const expandedLargeTitleHeight =
      largeTitleHeight + searchBarHeight + styles.searchContainer.marginTop

    const animatedFontSize = this.scrollAnimatedValue.interpolate({
      inputRange: [-height, 100],
      outputRange: [fontSize * 1.75, fontSize],
      extrapolate: 'clamp',
    })

    const animatedSearchScale = this.scrollAnimatedValue.interpolate({
      inputRange: [-searchBarHeight, 0],
      outputRange: [searchBarHeight, 0],
      extrapolate: 'clamp',
    })

    const animatedSearchScaleReverse = this.scrollAnimatedValue.interpolate({
      inputRange: [0, searchBarHeight],
      outputRange: [searchBarHeight, 0],
      extrapolate: 'clamp',
    })

    const animationLargeTitleHeight = this.scrollAnimatedValue.interpolate({
      inputRange: [-searchBarHeight, 0],
      outputRange: [expandedLargeTitleHeight, largeTitleHeight],
      extrapolate: 'clamp',
    })

    const animationLargeTitleHeightShrink = this.scrollAnimatedValue.interpolate(
      {
        inputRange: [0, searchBarHeight],
        outputRange: [expandedLargeTitleHeight, largeTitleHeight],
        extrapolate: 'clamp',
      },
    )

    const largeTitleAnimation = searchBarShrinking
      ? animationLargeTitleHeightShrink
      : animationLargeTitleHeight

    const searchFieldAnimation = searchBarShrinking
      ? animatedSearchScaleReverse
      : animatedSearchScale

    return (
      <View style={[styles.container, containerStyle]}>
        <View style={[styles.headerContainer, headerContainerStyle]}>
          <View
            style={[
              styles.headerComponentContainer,
              headerComponentContainerStyle,
            ]}>
            {headerLeft && (
              <View style={styles.headerComponentLeft}>{headerLeft}</View>
            )}
            {showCollapsedTitle && (
              <Fade
                style={styles.headerComponentMain}
                visible={isHeaderScrolled}
                direction={fadeDirection}>
                <Text
                  style={[
                    styles.headline,
                    headlineStyle,
                    headerLeft ? {marginLeft: -20} : {},
                  ]}>
                  {collapsedTitle || title}
                </Text>
              </Fade>
            )}
            <View />
          </View>
        </View>
        <ScrollComponent
          onScroll={Animated.event(
            [
              {
                nativeEvent: {contentOffset: {y: this.scrollAnimatedValue}},
              },
            ],
            {
              listener: this.handleScroll,
            },
          )}
          scrollEventThrottle={8}
          contentContainerStyle={scrollContainerStyle}
          {...scrollViewProps}>
          <>
            <Animated.View
              style={[
                styles.largeHeader,
                showSearchComponent
                  ? {
                      height: searchBarFixed
                        ? expandedLargeTitleHeight
                        : largeTitleAnimation,
                    }
                  : styles.largeHeaderWithoutSearch,
                theme === 'bordered' ? styles.borderedHeaderContainer : {},
                largeHeaderStyle,
              ]}
              onLayout={this.onLargeTitleLayout}>
              <View style={styles.scroll}>
                <View onLayout={this.onLayout}>
                  {extraTitleComponents ? (
                    <View style={styles.extraTitleComponents}>
                      {extraTitleComponents}
                    </View>
                  ) : null}
                  <Animated.Text
                    style={[
                      styles.title,
                      titleStyle,
                      titleStyles,
                      {
                        fontSize: animatedFontSize,
                      },
                    ]}>
                    {title}
                  </Animated.Text>
                  {prompt ? (
                    <Small style={styles.prompt}>{prompt}</Small>
                  ) : null}
                </View>
              </View>
              {showSearchComponent ? (
                <Animated.View
                  style={[
                    styles.searchContainer,
                    {
                      height: searchBarFixed
                        ? searchBarHeight
                        : searchFieldAnimation,
                    },
                  ]}>
                  <Fade visible={searchBarFixed}>
                    <TextInput placeholder="Search" />
                  </Fade>
                </Animated.View>
              ) : null}
            </Animated.View>
            <AnimatedSafeAreaView style={styles.children}>
              {children}
            </AnimatedSafeAreaView>
          </>
        </ScrollComponent>
      </View>
    )
  }
}

const containerHeight = ifIphoneX(88, 60)

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: 'white'},
  headerContainer: {
    height: containerHeight + 10,
    backgroundColor: 'white',
  },
  largeHeader: {
    backgroundColor: 'white',
    elevation: 0,
  },
  largeHeaderWithoutSearch: {
    paddingBottom: 15,
  },
  borderedHeaderContainer: {
    ...themeStyles.borderBottom,
  },
  headerComponentContainer: {
    backgroundColor: 'white',
    height: containerHeight,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingBottom: 12,
    marginLeft: 20,
    marginRight: 20,
    elevation: 1,
  },
  headerComponentLeft: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerComponentMain: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  headerComponentRight: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  headline: {
    ...headerTitleStyle,
    fontWeight: '500',
    textAlign: 'center',
  },
  title: {
    ...fonts.largeTitle,
  },
  prompt: {
    marginTop: 5,
    fontSize: 16,
    marginBottom: 10,
  },
  scroll: {
    marginLeft: 20,
    marginRight: 20,
  },
  searchContainer: {
    marginTop: 15,
    marginLeft: 20,
    marginRight: 20,
    height: SEARCH_BAR_HEIGHT,
    left: 0,
    right: 0,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: 15,
    paddingRight: 15,
  },
  search: {
    padding: 10,
    opacity: 0,
  },
  children: {
    flex: 1,
  },
  defaultButton: {},
  extraTitleComponents: {
    marginBottom: 20,
  },
})

// @ts-ignore
HeaderScrollView.defaultProps = {
  scrollViewProps: {},
  searchBarHeight: SEARCH_BAR_HEIGHT,
  showSearchComponent: false,
  ScrollComponent: ScrollView,
  theme: 'plain',
  showCollapsedTitle: true,
}

export default HeaderScrollView
