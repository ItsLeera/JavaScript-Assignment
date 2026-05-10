function endOther(a, b){
  a = a.toLowerCase();
  b = b.toLowerCase();
  return a.endsWith(b) || b.endsWith(a);
}