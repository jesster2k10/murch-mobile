import React from 'react'

interface BackspaceProps {
  ms: number
}

const Delay: React.FC<BackspaceProps> = () => <></>

// @ts-ignore
Delay.componentName = 'Delay'

export default Delay
