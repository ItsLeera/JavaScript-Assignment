function extraFront(str) {
  let front = str.length < 2 ? str : str.slice(0, 2);
  return front + front + front;
}