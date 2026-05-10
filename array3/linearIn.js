function linearIn(outer, inner){
  if (inner.length === 0) return true;
  
  let j = 0; // pointer for inner
  for (let i = 0; i < outer.length; i++) {
    if (outer[i] === inner[j]) {
      j++;
      if (j === inner.length) return true;
    }
  }
  return false;
}