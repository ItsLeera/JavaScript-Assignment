function squareUp(n){
  let result = [];
  for (let i = 1; i <= n; i++) {
    // Add zeros
    for (let j = 1; j <= n - i; j++) {
      result.push(0);
    }
    // Add decreasing numbers
    for (let j = i; j >= 1; j--) {
      result.push(j);
    }
  }
  return result;
}