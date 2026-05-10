function maxBlock(str){
  if (str.length === 0) return 0;
  let max = 1, current = 1;
  for (let i = 1; i < str.length; i++) {
    if (str[i] === str[i - 1]) {
      current++;
      max = Math.max(max, current);
    } else {
      current = 1;
    }
  }
  return max;
}