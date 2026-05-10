function sumNumbers(str){
  let sum = 0, i = 0;
  while (i < str.length) {
    if (/\d/.test(str[i])) {
      let num = 0;
      while (i < str.length && /\d/.test(str[i])) {
        num = num * 10 + parseInt(str[i]);
        i++;
      }
      sum += num;
    } else {
      i++;
    }
  }
  return sum;
}