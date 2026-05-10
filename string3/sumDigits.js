function sumDigits(str){
  let sum = 0;
  for (let char of str) {
    if (/\d/.test(char)) sum += parseInt(char);
  }
  return sum;
}