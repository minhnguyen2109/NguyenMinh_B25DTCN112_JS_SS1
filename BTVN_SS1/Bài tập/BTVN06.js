let bookName = prompt("Nhập tên sách:");
console.log(`Tên sách gốc: ${bookName}`);

let numberBook = Number(prompt("Nhập số thứ tự của sách trong thư viện:"));

let name = bookName.trim().toUpperCase();

let bookId = `LIB- ${name} - ${numberBook}`;
console.log(`Mã sách sau chuẩn hóa: ${bookId}`);


