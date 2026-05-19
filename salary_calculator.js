// HẰNG SỐ
const taxRate = 0.1;
const bonusRate = 1.5;

// BIẾN THAY ĐỔI
let baseSalary = 5000;
let overTimeHours = 10;

// TÍNH TIỀN OT
let otPay = overTimeHours * bonusRate;

// TỔNG LƯƠNG TRƯỚC THUẾ
let grossSalary = baseSalary + otPay;

// TIỀN THUẾ
let taxAmount = grossSalary * taxRate;

// LƯƠNG THỰC NHẬN
let finalSalary = grossSalary - taxAmount;

console.log("Lương thực nhận: " + finalSalary);
