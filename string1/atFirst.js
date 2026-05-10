function atFirst(str){
  if (str.length <= 2) return str.padEnd(2, "@");
  return str.substring(0, 2);
}