function deFront(str) {
  let result = "";
  if (str[0] === 'a') result += str[0];
  if (str[1] === 'b') result += str[1];
  return result + str.slice(2);
}