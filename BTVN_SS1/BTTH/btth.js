let bookName = prompt("mời nhập tên sách").trim().toUpperCase();
console.log("bookName", bookName);

let bookAuthor = prompt("mời nhập tên tác giả").trim().toUpperCase();
console.log("bookAuthor", bookAuthor);

let year = Number(prompt("nhập năm xuất bản"));
console.log("year", year);

let bookId =
  bookAuthor.slice(0, 3) +
  year +
  "-" +
  (Math.floor(Math.random() * 1000) + 1);
console.log("bookId", bookId);

let price = Number(prompt("nhập giá tiền một cuốn"));
console.log("price", price);

let quantity = Number(prompt("số lượng trong kho"));
console.log("quantity", quantity);

let bookYear = new Date().getFullYear() - year;
console.log("sách đã xuất bản được số năm là:", bookYear);

let total = quantity * price;
console.log(`tổng giá trị nhập kho là: ${total}`);
