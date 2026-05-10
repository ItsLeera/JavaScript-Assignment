function xyBalance(str){
  const lastX = str.lastIndexOf('x');
  if (lastX === -1) return true;
  return str.indexOf('y', lastX) !== -1;
}