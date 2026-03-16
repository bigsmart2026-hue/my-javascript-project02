let totalBill = 15000;
let numberOfPeople = 4;
let tipPercent = 10;

// Calculate tip
let tipAmount = (totalBill * tipPercent) / 100;

// Total bill including tip
let totalWithTip = totalBill + tipAmount;

// Amount each person pays
let eachPersonPays = totalWithTip / numberOfPeople;

console.log(`Tip amount: ${tipAmount}`);
console.log(`Total with tip: ${totalWithTip}`);
console.log(`Each person pays: ${eachPersonPays}`)