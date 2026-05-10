function startWord(str, word) {
  let first = word[0];
  let sub = str.slice(0, word.length);
  if (sub.length === word.length && sub.slice(1) === word.slice(1)) {
    return sub;
  }
  return "";
}