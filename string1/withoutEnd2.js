function withouEnd2(str) {
  if (str.length <= 2) return "";
  return str.slice(1, -1);
}
