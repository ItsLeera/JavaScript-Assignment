function nTwice(str, n){
  const front = str.substring(0,n);
  const back = str.substring(str.length -n)
  return front + back;
}