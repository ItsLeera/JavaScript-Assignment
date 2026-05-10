function xyzThere(str){
  for (let i = 0; i < str.length - 2; i++) {
    if (str.substring(i, i + 3) === "xyz") {
      if (i === 0 || str[i - 1] !== '.') return true;
    }
  }
  return false;
}