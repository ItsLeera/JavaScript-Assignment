function mirrorEnds(string){
  let i = 0;
  while (i < string.length && string[i] === string[string.length - 1 - i]) i++;
  return string.substring(0, i);
}