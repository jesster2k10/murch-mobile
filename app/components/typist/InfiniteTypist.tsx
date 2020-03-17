import React, {useState} from 'react'
import Typist, {TypistProps} from './Typist'

type InfiniteTypistProps = TypistProps & {
  children: React.ReactNode
  delay?: number
}

export const InfiniteTypist = ({
  children,
  delay = 250,
  ...props
}: InfiniteTypistProps) => {
  const [typingIndex, setTypingIndex] = useState(0)
  const updateTypingIndex = () => {
    setTimeout(() => {
      setTypingIndex(typingIndex + 1)
    }, delay)
  }

  return (
    <Typist {...props} key={typingIndex} onTypingDone={updateTypingIndex}>
      {children}
    </Typist>
  )
}

InfiniteTypist.Backspace = Typist.Backspace
