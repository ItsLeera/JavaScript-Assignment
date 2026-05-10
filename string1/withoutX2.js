function withoutX2(str) {
  let first = str[0] === 'x' ? '' : str[0] || '';
  let second = str[1] === 'x' ? '' : str[1] || '';
  return first + second + str.slice(2);
}