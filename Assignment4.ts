/*
 * @author Marco Cantusci
 * @verion 1.0.0
 * @date 2025-11-15
 * @fileoverview Interest rate calculator
 */


// input
const initialValueString: string = prompt("Enter the intitial amount of money: \n") || "\n";
const initialValueNumber: number = parseFloat(initialValueString);

const interestRateString: string = prompt("Enter the interest rate(%): \n") || "\n";
const interestRateNumber: number = parseFloat(interestRateString);

// make interest rate into a decimal
const interestRateNumberDecimal: number = interestRateNumber / 100;

// header
console.log(`${"Year".padEnd(10)}${"Initial".padStart(10)}${"Interest".padStart(15)}${"Current".padStart(15)}`);

// year 1
const interestGained1: number = initialValueNumber * interestRateNumberDecimal;
const balance1: number = initialValueNumber + interestGained1;
console.log(`${"1".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained1.toFixed(2).padStart(15)}${balance1.toFixed(2).padStart(15)}`);

// year 2
const interestGained2: number = balance1 * interestRateNumberDecimal;
const balance2: number = balance1 + interestGained2;
console.log(`${"2".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained2.toFixed(2).padStart(15)}${balance2.toFixed(2).padStart(15)}`);

// year 3
const interestGained3: number = balance2 * interestRateNumberDecimal;
const balance3: number = balance2 + interestGained3;
console.log(`${"3".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained3.toFixed(2).padStart(15)}${balance3.toFixed(2).padStart(15)}`);

// year 4
const interestGained4: number = balance3 * interestRateNumberDecimal;
const balance4: number = balance3 + interestGained4;
console.log(`${"4".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained4.toFixed(2).padStart(15)}${balance4.toFixed(2).padStart(15)}`);

// year 5
const interestGained5: number = balance4 * interestRateNumberDecimal;
const balance5: number = balance4 + interestGained5;
console.log(`${"5".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained5.toFixed(2).padStart(15)}${balance5.toFixed(2).padStart(15)}`);

// year 6
const interestGained6: number = balance5 * interestRateNumberDecimal;
const balance6: number = balance5 + interestGained6;
console.log(`${"6".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained6.toFixed(2).padStart(15)}${balance6.toFixed(2).padStart(15)}`);

// year 7
const interestGained7: number = balance6 * interestRateNumberDecimal;
const balance7: number = balance6 + interestGained7;
console.log(`${"7".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained7.toFixed(2).padStart(15)}${balance7.toFixed(2).padStart(15)}`);

// year 8
const interestGained8: number = balance7 * interestRateNumberDecimal;
const balance8: number = balance7 + interestGained8;
console.log(`${"8".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained8.toFixed(2).padStart(15)}${balance8.toFixed(2).padStart(15)}`);

// year 9
const interestGained9: number = balance8 * interestRateNumberDecimal;
const balance9: number = balance8 + interestGained9;
console.log(`${"9".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained9.toFixed(2).padStart(15)}${balance9.toFixed(2).padStart(15)}`);

// year 10
const interestGained10: number = balance9 * interestRateNumberDecimal;
const balance10: number = balance9 + interestGained10;
console.log(`${"10".padEnd(10)}${initialValueNumber.toFixed(2).padStart(10)}${interestGained10.toFixed(2).padStart(15)}${balance10.toFixed(2).padStart(15)}`);

console.log("\nDone");
