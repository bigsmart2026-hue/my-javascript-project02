let n = 36;

// Even or Odd
if (n % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// Positive, Negative, or Zero
if (n > 0) {
  console.log("Positive");
} else if (n < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

// Divisible by 4
if (n % 4 === 0) {
  console.log("Divisible by 4");
} else {
  console.log("Not divisible by 4");
}

// Perfect Square
let root = Math.sqrt(n);
if (root % 1 === 0) {
  console.log("Perfect square");
} else {
  console.log("Not a perfect square");
}