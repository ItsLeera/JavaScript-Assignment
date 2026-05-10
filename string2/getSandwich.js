function getSandwich(str) {
  let first = str.indexOf("bread");
  let last = str.lastIndexOf("bread");
  if (first !== last) {
    return str.slice(first + 5, last);
  }
  return "";
}