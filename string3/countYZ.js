function countYZ(str){
  let count = 0;
  const lower = str.toLowerCase();
  for (let i = 0; i < lower.length; i++) {
    if ((lower[i] === 'y' || lower[i] === 'z') &&
        (i === lower.length - 1 || !/[a-z]/.test(lower[i + 1]))) {
      count++;
    }
  }
  return count;
}