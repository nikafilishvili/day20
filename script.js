function createArray(n) {
  let arr = [];
  for (let i = 1; i <= n; i++) {
    arr.push(i);
  }
  return arr;
}

console.log(createArray(5));  



function reverseArray(arr) {
  let reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  return reversed;
}

console.log(reverseArray([1, 2, 3, 4, 5])); 



function maxNumber(arr) {
  let max = arr[0]; 
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

console.log(maxNumber([2, 6, 4, 3, 7, 5])); 



function countNumber(arr, x) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === x) {
      count++;
    }
  }

  return count;
}

console.log(countNumber([1, 2, 2, 2, 2, 3, 3, 3, 4], 2)); 



function longestWord(arr) {
  let longest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i].length > longest.length) {
      longest = arr[i];
    }
  }

  return longest;
}

console.log(longestWord(["hello", "world", "javascript", "hi"])); 