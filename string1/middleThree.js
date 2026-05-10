function middleThree(str){
  const mid = Math.floor(str.length / 2);
  return str.substring(mid - 1, mid + 2);
}