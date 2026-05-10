function frontAgain(str) {
  if (str.length < 2) return false;
  return str.slice(0, 2) === str.slice(-2);
}