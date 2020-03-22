/**
 * Groups an array of objects in X and N chunks
 * in an ongoing sequence.
 */
export function chunk<T>(array: T[], upper: number, lower: number): T[][] {
  const tempArr = array.slice()
  const output = []
  let removeUpper = true
  while (tempArr.length) {
    output.push(tempArr.splice(0, removeUpper ? upper : lower))
    removeUpper = !removeUpper
  }

  return output
}

export const insert = <T>(array: T[], index: number, newItem: T) => [
  ...array.slice(0, index),
  newItem,
  ...array.slice(index),
]
