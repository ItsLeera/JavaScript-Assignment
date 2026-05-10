function catDog(str){
   let cat = 0, dog = 0;
  for (let i = 0; i < str.length - 2; i++) {
    if (str.substring(i, i + 3) === "cat") cat++;
    if (str.substring(i, i + 3) === "dog") dog++;
  }
  return cat === dog;
}