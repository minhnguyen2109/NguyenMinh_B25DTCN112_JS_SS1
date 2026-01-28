let bookName = prompt("Nhập tên sách:");
console.log(`Sách: ${bookName}`);

let Year = Number(prompt("Nhập năm xuất bản của sách:"));
console.log(`Năm xuất bản: ${Year}`);

let bookYear = new Date().getFullYear();
let bookAge = bookYear - Year;
console.log(`Tuổi của sách: ${bookAge} năm`);
