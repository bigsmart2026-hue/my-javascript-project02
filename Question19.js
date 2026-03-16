let unitsUsed = 120;
let bill = 0;

if (unitsUsed <= 50) {
  bill = unitsUsed * 10;
} else if (unitsUsed <= 100) {
  bill = (50 * 10) + (unitsUsed - 50) * 15;
} else {
  bill = (50 * 10) + (50 * 15) + (unitsUsed - 100) * 20;
}

console.log("Units used:", unitsUsed);
console.log("Total bill: ₦" + bill);

 unitsUsed = 30;
 bill = 0;

if (unitsUsed <= 50) bill = unitsUsed * 10;
else if (unitsUsed <= 100) bill = 50 * 10 + (unitsUsed - 50) * 15;
else bill = 50 * 10 + 50 * 15 + (unitsUsed - 100) * 20;

console.log("Units used:", unitsUsed);
console.log("Total bill: ₦" + bill);

unitsUsed = 75;
if (unitsUsed <= 50) bill = unitsUsed * 10;
else if (unitsUsed <= 100) bill = 50 * 10 + (unitsUsed - 50) * 15;
else bill = 50 * 10 + 50 * 15 + (unitsUsed - 100) * 20;

console.log("Units used:", unitsUsed);
console.log("Total bill: ₦" + bill);

unitsUsed = 100;
if (unitsUsed <= 50) bill = unitsUsed * 10;
else if (unitsUsed <= 100) bill = 50 * 10 + (unitsUsed - 50) * 15;
else bill = 50 * 10 + 50 * 15 + (unitsUsed - 100) * 20;

console.log("Units used:", unitsUsed);
console.log("Total bill: ₦" + bill);

unitsUsed = 200;
if (unitsUsed <= 50) bill = unitsUsed * 10;
else if (unitsUsed <= 100) bill = 50 * 10 + (unitsUsed - 50) * 15;
else bill = 50 * 10 + 50 * 15 + (unitsUsed - 100) * 20;

console.log("Units used:", unitsUsed);
console.log("Total bill: ₦" + bill);