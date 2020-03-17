import React from 'react'
import {StyleSheet} from 'react-native'
import styled from 'styled-components/native'
import {TextRow} from 'components'
import {metrics, themeStyles, fontFamilies, colors} from 'theme'
import {rfs} from 'utils/rfs'
import {useNavigation} from '@react-navigation/native'
import SegmentedControlTab from 'react-native-segmented-control-tab'
import SalesChart from '../components/SalesChart'
import SalesChartHeader from '../components/SalesChartHeader'

const DashboardScreen = () => {
  const {setOptions} = useNavigation()
  const data = [23.45, 302, 0, 100, 0, 20, 8]
  const months = ['MON', 'TUES', 'WED', 'THURS', 'FRI', 'SAT', 'SUN']
  setOptions({
    headerStyle: {
      borderBottomWidth: 0,
      shadowColor: 'transparent',
    },
  })

  return (
    <Container>
      <SegmentedControlTab
        values={['Today', 'This Week', 'This Month', 'This Year']}
        tabsContainerStyle={styles.tabs}
        tabTextStyle={styles.tabLabel}
        tabStyle={styles.tab}
        activeTabStyle={styles.activeTab}
        borderRadius={3}
      />
      <Header>
        <SalesChartHeader />
        <SalesChart data={data} labels={months} />
      </Header>
      <Links>
        <TextRow title="Analytics" />
        <TextRow title="Disputes" />
        <TextRow title="Refunds" />
        <TextRow title="Reviews" />
      </Links>
    </Container>
  )
}

const Container = styled.View``

const Header = styled.View`
  background-color: ${({theme}) => theme.background};
  margin-bottom: 10px;
  padding-bottom: 10px;
  ${({theme}) => theme.borderBottom}
`

const Links = styled.View`
  background-color: ${({theme}) => theme.background};
  ${({theme}) => theme.borderTop}
`

const styles = StyleSheet.create({
  tabs: {
    paddingBottom: 10,
    paddingHorizontal: metrics.containerPadding,
    ...themeStyles.borderBottom,
    backgroundColor: 'white',
  },
  tabLabel: {
    fontFamily: fontFamilies.regular,
    fontSize: rfs(10),
    color: colors.text,
  },
  tab: {
    borderColor: colors.text,
  },
  activeTab: {
    backgroundColor: colors.text,
  },
})

export default DashboardScreen
