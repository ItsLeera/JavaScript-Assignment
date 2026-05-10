function plusOut(str, word) {
  let result = "";
  for (let i = 0; i < str.length; ) {
    if (str.slice(i, i + word.length) === word) {
      result += word;
      i += word.length;
    } else {
      result += "+";
      i++;
    }
  }
  return result;
}