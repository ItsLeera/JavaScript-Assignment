function lastChars(a, b){
  const first = a.length === 0 ? "@" : a[0];
  const last = b.length === 0 ? "@" : b[b.length - 1];
  return first + last;
}