// ეს პროგრამა ითვლის, როგორ გაინაწილონ მეგობრებმა რესტორნის ანგარიში.


const billText = "125";
const friends = 4;
const walletMoney = 200;

const bill = Number(billText);


const remainder = bill % friends;

const share = (bill - remainder) / friends;


const friendsAreEven = friends % 2 === 0;


const sharesAddUp = share * friends + remainder === bill;
const splitsEvenly = remainder === 0;

const canPay = walletMoney >= bill && bill > 0;

console.log("Bill text:", billText);
console.log("Bill as number:", bill);
console.log("Number of friends:", friends);
console.log("Each friend pays (whole number):", share);
console.log("Remainder:", remainder);
console.log("Is the number of friends even?", friendsAreEven);
console.log("Does share * friends + remainder equal the bill?", sharesAddUp);
console.log("Does the bill split evenly?", splitsEvenly);
console.log("Enough money in wallet and bill > 0?", canPay);


console.log('Number("ten"):', Number("ten"));