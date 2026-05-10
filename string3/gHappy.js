function gHappy(str){
  for (let i = 0; i < str.length; i++) {
    if (str[i] === 'g') {
      if ((i === 0 || str[i - 1] !== 'g') && (i === str.length - 1 || str[i + 1] !== 'g')) {
        return false;
      }
    }
  }
  return true;
}