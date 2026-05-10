function repeatEnd(str, n){
  const end = str.substring(str.length - n);
  return end.repeat(n);
}