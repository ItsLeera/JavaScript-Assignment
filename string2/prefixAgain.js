function prefixAgain(str, n){
  const prefix = str.substring(0, n);
  return str.indexOf(prefix, n) !== -1;
}