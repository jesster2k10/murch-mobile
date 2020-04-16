import React, {Component} from 'react'
import {Text, StyleSheet, StyleProp, TextStyle} from 'react-native'
import Cursor, {CursorProps} from './Cursor'
import Backspace from './Backspace'
import Delay from './Delay'
import * as utils from './utils'

const ACTION_CHARS = ['🔙', '⏰']

export interface TypistProps {
  children: React.ReactNode
  avgTypingDelay?: number
  stdTypingDelay?: number
  startDelay?: number
  cursor?: CursorProps
  onCharacterTyped?: (character: string, idx: number) => void
  onLineTyped?: (decoratedLine: string, lineIdx: number) => void
  onTypingDone?: () => void
  delayGenerator?: (
    mean: number,
    std: number,
    opt?: Record<string, any>,
  ) => void
  style?: StyleProp<TextStyle>
}

interface TypistState {
  textLines: any[]
  isDone: boolean
}

export default class Typist extends Component<TypistProps> {
  private mounted = false
  private linesToType: any[] = []
  private introducedDelay = null

  // eslint-disable-next-line react/static-property-placement
  static defaultProps = {
    className: '',
    avgTypingDelay: 70,
    stdTypingDelay: 25,
    startDelay: 0,
    cursor: {},
    onCharacterTyped: () => {},
    onLineTyped: () => {},
    onTypingDone: () => {},
    delayGenerator: utils.gaussianRnd,
  }

  constructor(props: TypistProps) {
    super(props)
    if (props.children) {
      this.linesToType = utils.extractTextFromElement(props.children)
    }
  }

  state: TypistState = {
    textLines: [],
    isDone: false,
  }

  componentDidMount() {
    this.mounted = true
    const {children, startDelay = 0} = this.props
    if (children) {
      if (startDelay > 0) {
        setTimeout(this.typeAllLines.bind(this), startDelay)
      } else {
        this.typeAllLines()
      }
    } else {
      this.onTypingDone()
    }
  }

  shouldComponentUpdate(_nextProps: TypistProps, nextState: any) {
    const {isDone, textLines} = this.state
    if (nextState.textLines.length !== textLines.length) {
      return true
    }
    for (let idx = 0; idx < nextState.textLines.length; idx++) {
      const line = textLines[idx]
      const nextLine = nextState.textLines[idx]
      if (line !== nextLine) {
        return true
      }
    }
    return isDone !== nextState.isDone
  }

  componentWillUnmount() {
    this.mounted = false
  }

  onTypingDone = () => {
    const {onTypingDone} = this.props
    if (!this.mounted) {
      return
    }
    this.setState({isDone: true})
    if (onTypingDone) {
      onTypingDone()
    }
  }

  delayGenerator = (
    line: string,
    lineIdx: number,
    character: string,
    charIdx: number,
  ) => {
    const {avgTypingDelay, stdTypingDelay} = this.props
    const mean = avgTypingDelay || 70
    const std = stdTypingDelay || 25
    const {delayGenerator = utils.gaussianRnd} = this.props

    return delayGenerator(mean, std, {
      line,
      lineIdx,
      character,
      charIdx,
      defDelayGenerator: (mn: number = mean, st: number = std) =>
        utils.gaussianRnd(mn, st),
    })
  }

  typeLine = (line: any, lineIdx: number) => {
    if (!this.mounted) {
      return Promise.resolve()
    }

    let decoratedLine = line
    const {onLineTyped} = this.props

    if (utils.isBackspaceElement(line)) {
      if (line.props.delay > 0) {
        this.introducedDelay = line.props.delay
      }
      decoratedLine = String('🔙').repeat(line.props.count)
    } else if (utils.isDelayElement(line)) {
      this.introducedDelay = line.props.ms
      decoratedLine = '⏰'
    }

    return new Promise((resolve, reject) => {
      const {textLines} = this.state
      this.setState({textLines: textLines.concat([''])}, () => {
        utils
          .eachPromise(
            decoratedLine,
            this.typeCharacter,
            decoratedLine,
            lineIdx,
          )
          .then(() => {
            if (onLineTyped) {
              onLineTyped(decoratedLine, lineIdx)
            }
          })
          .then(resolve)
          .catch(reject)
      })
    })
  }

  typeCharacter = (
    character: string,
    charIdx: number,
    line: any,
    lineIdx: number,
  ) => {
    if (!this.mounted) {
      return Promise.resolve()
    }
    const {onCharacterTyped} = this.props

    return new Promise((resolve) => {
      const {textLines: unslicedLines} = this.state
      const textLines = unslicedLines.slice()

      utils.sleep(this.introducedDelay || 0).then(() => {
        this.introducedDelay = null

        const isBackspace = character === '🔙'
        const isDelay = character === '⏰'
        if (isDelay) {
          resolve()
          return
        }

        if (isBackspace && lineIdx > 0) {
          let prevLineIdx = lineIdx - 1
          let prevLine: any = textLines[prevLineIdx]

          for (let idx = prevLineIdx; idx >= 0; idx--) {
            if (prevLine.length > 0 && !ACTION_CHARS.includes(prevLine[0])) {
              break
            }
            prevLineIdx = idx
            prevLine = textLines[prevLineIdx]
          }

          textLines[prevLineIdx] = prevLine.substr(0, prevLine.length - 1)
        } else {
          textLines[lineIdx] += character
        }

        this.setState({textLines}, () => {
          const delay = this.delayGenerator(line, lineIdx, character, charIdx)
          if (onCharacterTyped) {
            onCharacterTyped(character, charIdx)
          }
          setTimeout(resolve, delay)
        })
      })
    })
  }

  typeAllLines(lines = this.linesToType) {
    return utils
      .eachPromise(lines, this.typeLine)
      .then(() => this.onTypingDone())
  }

  static Backspace = Backspace
  static Delay = Delay

  render() {
    const {cursor, style, children} = this.props
    const {isDone, textLines} = this.state
    const innerTree = utils.cloneElementWithSpecifiedText({
      element: children,
      textLines,
    })

    return (
      <Text style={[styles.typist, style]}>
        {innerTree}
        <Cursor isDone={isDone} {...cursor} />
      </Text>
    )
  }
}

const styles = StyleSheet.create({
  typist: {},
})
