function repeatFront(str, n){
  let result = "";
  for (let i = 0; i < n; i++) {
    result += str.substring(0, n - i);
  }
  return result;
}