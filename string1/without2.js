function without2(str) {
  if (str.length < 2) return str;
  if (str.slice(0, 2) === str.slice(-2)) {
    return str.slice(2);
  }
  return str;
}