function mixString(a, b){
  let result = "";
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    result += a[i] + b[i];
  }
  return result + a.substring(len) + b.substring(len);
}