function lastTwo(str) {
  if (str.length < 2) return str;
  return str.slice(0, -2) + str[str.length - 1] + str[str.length - 2];
}