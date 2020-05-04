import {UIManager} from 'react-native'

export interface Dimensions {
  x: number
  y: number
  w: number
  h: number
}

const SCALE_MULTIPLIER = 1.2

export function getScale(currentDistance: number, initialDistance: number) {
  return (currentDistance / initialDistance) * SCALE_MULTIPLIER
}

export function pow2abs(a: number, b: number) {
  // eslint-disable-next-line no-restricted-properties
  return Math.pow(Math.abs(a - b), 2)
}

export function getDistance(touches: any[]) {
  const [a, b] = touches

  if (a == null || b == null) {
    return 0
  }
  return Math.sqrt(pow2abs(a.pageX, b.pageX) + pow2abs(a.pageY, b.pageY))
}

export function measureNode(node?: number) {
  return new Promise<Dimensions>((resolve, reject) => {
    ;(UIManager as any).measureLayoutRelativeToParent(
      node,
      (e: Error) => reject(e),
      (x: number, y: number, w: number, h: number) => {
        resolve({x, y, w, h})
      },
    )
  })
}
