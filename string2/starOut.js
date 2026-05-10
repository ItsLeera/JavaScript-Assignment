function starOut(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '*' ||
       (i > 0 && str[i - 1] === '*') ||
       (i < str.length - 1 && str[i + 1] === '*')) {
      continue;
    }
    result += str[i];
  }
  return result;
}