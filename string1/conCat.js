function conCat(a, b) {
  if (a.endsWith(b[0])) {
    return a + b.slice(1);
  }
  return a + b;
}