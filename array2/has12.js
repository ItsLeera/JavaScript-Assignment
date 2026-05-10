function has12(nums){
  let seen1 = false;
  for (let num of nums) {
    if (num === 1) seen1 = true;
    if (seen1 && num === 2) return true;
  }
  return false;
}