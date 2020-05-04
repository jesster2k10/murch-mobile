import React from 'react'
import {View} from 'react-native'
import {BarChart, Grid, XAxis} from 'react-native-svg-charts'
import {metrics, fonts, fontFamilies, colors} from 'theme'
import {rfs} from 'theme/rfs'
import {createLabels} from './Labels'

interface SalesChartProps {
  data: number[]
  labels: string[]
}

const SalesChart = ({data, labels}: SalesChartProps) => {
  const fill = colors.text
  const Labels = createLabels(data)
  return (
    <View>
      <BarChart
        style={barStyles.chart}
        data={data}
        svg={{fill}}
        animate
        contentInset={barStyles.contentInset}>
        <Grid svg={barStyles.grid} />
        <Labels />
      </BarChart>
      <XAxis
        style={barStyles.labels}
        data={labels}
        formatLabel={(_: any, index: number) => labels[index]}
        contentInset={{left: 20, right: 20}}
        svg={barStyles.barLabel}
      />
    </View>
  )
}

const barStyles = {
  chart: {
    height: metrics.screenHeight * 0.3,
  },
  labels: {
    paddingHorizontal: 15,
    marginTop: 5,
  },
  barLabel: {
    ...fonts.caption,
    fontSize: rfs(9),
    fill: 'gray',
  },
  grid: {
    opacity: 0.4,
  },
  contentInset: {
    top: 15,
    left: 15,
    right: 15,
    bottom: 15,
  },
  amount: {
    fontFamily: fontFamilies.bold,
    alignmentBaseline: 'middle',
    textAnchor: 'middle',
    fontSize: rfs(9),
  },
}

export default SalesChart
