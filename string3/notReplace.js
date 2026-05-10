function notReplace(str){
  let result = "";
  let i = 0;
  while (i < str.length) {
    if (i <= str.length - 2 &&
        str.substring(i, i + 2).toLowerCase() === "is" &&
        (i === 0 || !/[a-zA-Z]/.test(str[i - 1])) &&
        (i + 2 === str.length || !/[a-zA-Z]/.test(str[i + 2]))) {
      result += "is not";
      i += 2;
    } else {
      result += str[i];
      i++;
    }
  }
  return result;
}