import React from 'react'

interface BackspaceProps {
  count: number
  delay?: number
}

const Backspace: React.FC<BackspaceProps> = () => <></>

// @ts-ignore
Backspace.componentName = 'Backspace'

Backspace.defaultProps = {
  count: 1,
  delay: 0,
}

export default Backspace
