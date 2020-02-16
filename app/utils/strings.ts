export function withCount(str: string, count: number) {
  return `${str} ${count > 1 ? `(${count})` : ''}`
}

export function titleCase(item: string = '') {
  const str = item || ''
  return str
    .toLowerCase()
    .split(' ')
    .map(
      word =>
        word
          .toLowerCase()
          .charAt(0)
          .toUpperCase() + word.toLowerCase().slice(1),
    )
    .join(' ')
}

export function truncate(
  str: string,
  length: number = 100,
  delim: string | undefined = '...',
) {
  if (str.length > length) {
    return str.substring(0, length - delim.length) + delim
  } else {
    return str
  }
}
