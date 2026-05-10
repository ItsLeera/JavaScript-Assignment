function make2(a, b) {
  let result = [];
  for (let i = 0; i < a.length && result.length < 2; i++) {
    result.push(a[i]);
  }
  for (let i = 0; i < b.length && result.length < 2; i++) {
    result.push(b[i]);
  }
  return result;
}