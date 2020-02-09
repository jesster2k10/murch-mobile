import moment from 'moment'

moment.updateLocale('en', {
  relativeTime: {
    future: 'in %s',
    past: '%s ago',
    s: 'a few seconds',
    ss: '%ds',
    m: 'a minute',
    mm: '%dm',
    h: 'an hour',
    hh: '%d hours',
    d: 'a day',
    M: 'a month',
    MM: '%dw',
    y: 'a year',
    yy: '%dy',
  },
})
