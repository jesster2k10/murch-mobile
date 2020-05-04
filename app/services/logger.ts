import moment from 'moment'

type LogType = 'action' | 'reaction' | 'transaction' | 'compute'

// Code is taken from mobx-logger library with slight enchatments
class Logger {
  get enabled() {
    return __DEV__
  }

  get now() {
    return moment().format('HH:mm:ss:SS')
  }

  get console(): any {
    return console
  }

  log(event: any) {
    if (!this.enabled) {
      return
    }

    switch (event.type) {
      case 'action':
        return this.logAction(event)
      case 'reaction':
        return this.logReaction(event)
      case 'transaction':
        return this.logTransaction(event)
      case 'compute':
        return this.logCompute(event)
    }
  }

  logAction(event: any) {
    this.console.groupCollapsed(
      '%c%s  %s  %s.%s()',
      this.style('#000'),
      this.now,
      this.padStart('ACTION', 8),
      event.object?.name ?? event.object,
      event.name,
    )
    this.console.log('%cFunction %o', this.style('#777'), event.fn)
    this.console.log('%cArguments %o', this.style('#777'), event.arguments)
    this.console.log('%cTarget %o', this.style('#777'), event.object)
    this.console.log('%cEvent %o', this.style('#777'), event)
    this.console.groupEnd()
  }

  logReaction(event: any) {
    const name = event.name.replace('#null', '')
    this.console.groupCollapsed(
      '%c%s  %s  %s',
      this.style('#9E9E9E'),
      this.now,
      this.padStart('REACTION', 8),
      name,
    )

    const observables = event.observing || []
    const names = observables.map((it: any) => it?.name)
    if (names.length > 0) {
      this.console.log('%cObserving %o', this.style('#777'), names)
    }

    this.console.log('%cEvent %o', this.style('#777'), event)
    this.console.groupEnd()
  }

  logTransaction(event: any) {
    this.console.groupCollapsed(
      '%c%s  %s  %s',
      this.style('#7B7B7B'),
      this.now,
      this.padStart('TX', 8),
      event,
    )
    this.console.log('%cEvent %o', this.style('#777'), event)
    this.console.groupEnd()
  }

  logCompute(event: any) {
    const name = event.object
    let propName = this.getPropName(event)
    if (propName) {
      propName = `.${propName}`
    }
    this.console.groupCollapsed(
      '%c%s  %s  %s%s',
      this.style('#9E9E9E'),
      this.now,
      this.padStart('COMPUTE', 8),
      name,
      propName,
    )
    this.console.log('%cEvent %o', this.style('#777'), event)
    this.console.groupEnd()
  }

  private getPropName = (event: any) => {
    if (event.name != null) {
      return event.name
    }
    const values = event.object?.$mobx?.values || {}
    return (
      Object.keys(values).filter((key) => {
        const value = values[key]
        return value?.derivation === event.fn
      })[0] || ''
    )
  }

  private style = (color: string, bold = true) => {
    return `color:${color};font-weight:${bold ? '600' : '300'};font-size:11px`
  }

  private repeat = (str: string, times: number) =>
    new Array(times + 1).join(str)

  private padStart = (value: number | string, length: number, char = '') =>
    this.repeat(char, length - value.toString().length) + value
}

export default Logger
