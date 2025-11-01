// Duyệt qua các số từ 1 -> 100
// - Nếu chia hết cho 3 thì in ra Kyanon
// - Nếu chia hết cho 5 thì in ra Digital
// - Nếu chia hết cho 15 thì in ra Kyanon Digital
// - Trường hợp còn lại in ra số đó
for (let i = 1; i <= 100; i++) {

if (i % 3 === 0) {
    console.log("Kyanon");
  }else if (i % 5=== 0){
    onsole.log("Digital");
  } else if (i % 15 === 0) {
    console.log("Kyanon Digital");
  }

  else {
    console.log(i);
  }
}
