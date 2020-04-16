import React, {useState, useEffect} from 'react'
import moment, {Moment} from 'moment'

interface AutoUpdatingDateProps {
  date: any
  children: (moment: Moment) => JSX.Element
}

const getTimeInterval = (date: Moment) => {
  const now = moment()
  if (date.diff(now, 'day') < 1) {
    const hoursDiff = date.diff(now, 'h')
    if (hoursDiff > 1) {
      return 1000 * 60 * 60
    } else {
      return 3000
    }
  }
}

export const AutoUpdatingDate: React.FC<AutoUpdatingDateProps> = (props) => {
  const [date, setDate] = useState(moment(props.date))

  useEffect(() => {
    const hourDiff = moment().diff(props.date, 'hours')
    if (hourDiff < 24) {
      const timeInterval = getTimeInterval(date)
      let interval: any

      if (timeInterval) {
        interval = setInterval(() => {
          setDate(date)
        }, timeInterval)
      }

      if (!timeInterval && interval) {
        clearInterval(interval)
      }

      return function () {
        clearInterval(interval)
      }
    }
  }, [date, props.date])

  return props.children(date)
}
