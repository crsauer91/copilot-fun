// Module 05 — Exercise 01 Solution

function multiplicationTable(n) {
  let result = "";
  for (let i = 1; i <= 10; i++) {
    result += `${n} x ${i} = ${n * i}\n`;
  }
  return result.trim();
}

function sumTo(n) {
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
}

function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (const char of str.toLowerCase()) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

function objectToArray(obj) {
  const result = [];
  for (const key in obj) {
    result.push(`${key}: ${obj[key]}`);
  }
  return result;
}

console.log(multiplicationTable(4));
console.log(sumTo(10));                 // 55
console.log(countVowels("JavaScript")); // 3
console.log(objectToArray({ name: "Alice", age: 30 }));

module.exports = { multiplicationTable, sumTo, countVowels, objectToArray };
