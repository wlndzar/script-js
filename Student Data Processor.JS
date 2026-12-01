console.log("===============================")
console.log("=====Student data processor====")
console.log("===============================")

//PART1
const studentName = "  aHmAd fAuZaN  ";
// Membersihkan nama
const cleanName = studentName.trim().toLowerCase().split(" ")
.map(kata => kata[0].toUpperCase() + kata.slice(1))
.join(" ");

// Membuat username
const username = cleanName
    .split(" ")
    .join(".")
    .toLowerCase();

//PART 2
const cekName = cleanName.includes('Ahmad');
const namaPanggilan = cleanName.slice(0, 5);
const namaSiswaBaru = cleanName.replace('Ahmad', 'Budi');

//PART3
const ageText = "17 tahun";
const age = parseInt(ageText);
//BONUS
const currentYear = new Date().getFullYear();
const birthYear = currentYear - age;

//PART4
const scoreText = "85.678";
const scoreDesimal = parseFloat(scoreText);
const Formatted = scoreDesimal.toFixed(2);
const angkaX = Math.round(86,5);// yg terdekat (atas/bawah)
const angkaY = Math.floor(85,9);// ke bawah
const angkaZ = Math.ceil(86,1);// ke atas

//PART5
let grade

if (scoreDesimal >= 90){
    grade = "A";
} else if(scoreDesimal >= 80){
    grade = "B";
} else if (scoreDesimal >= 70){
    scoreDesimal = "C";
} else if (scoreDesimal >= 60){
    scoreDesimal ="D";
} else {
    scoreDesimal = "E";
};

//PART 6
const registrationText = "21-08-2026";

const dateParts = registrationText.split("-");
const day = Number(dateParts[0]);
const month = Number(dateParts[1]);
const year = Number(dateParts[2]);

//PART7
const now = new Date();
const tahunIni = now.getFullYear();
const bulanIni = now.getMonth() + 1;
const tanggalIni = now.getDate();
const hariIni = now.getDay();
const jamIni = now.getHours();
const menitIni = now.getMinutes();

//PART8
const sekarang = new Date();
function formatDate(date) {
    const hari = String(date.getDate()).padStart(2, "0");
    const bulan = String(date.getMonth() + 1).padStart(2, "0");
    const tahun = String(date.getFullYear());

    return `${hari}/${bulan}/${tahun}`;
}

//PART9
const dice = Math.floor(Math.random() * 6) + 1;

let diceResult;

if (dice === 6) {
    diceResult = "🔥 JACKPOT!";
} else if (dice === 1) {
    diceResult = "💀 BAD LUCK!";
} else {
    diceResult = "😎 GOOD LUCK!";
}





console.log(`👤 STUDENT 
-------------------------------------`)
console.log(`👤 Original Name : "${studentName}"`);
console.log(`🧹 Clean Name    : ${cleanName}`);
console.log(`🔑 Username      : ${username}`);

console.log(`
🔎 NAME ANALYSIS
----------------------------------------
`)
console.log(`🔎 Contains Ahmad : ${cekName}`);
console.log(`✂️  First 5 chars : ${namaPanggilan}`);
console.log(`🔄 Replacement : ${namaSiswaBaru}`);


console.log(`
🎂 AGE
----------------------------------------    
    `)
console.log(`🎂 Age Text : "${ageText}"`);
console.log(`🎂 Age : ${age}`);
console.log(`📅 Current Year : ${currentYear}`);
console.log(`🎂 Age          : ${age}`);
console.log(`📆 Birth Year   : ${birthYear}`);

console.log(`
📊 SCORE
-----------------------------------------    
    `)
console.log(`📊 Original Score : ${scoreText}`);
console.log(`📊 Score : ${scoreDesimal}`);
console.log(`🎯 Formatted : ${Formatted}`);
console.log(`🔵  Round : ${angkaX}`);
console.log(`⬇️  Floor : ${angkaY}`);
console.log(`⬆️  Ceil : ${angkaZ}`);
console.log(`🏆 Grade : ${grade}`);

console.log(`
📅 REGISTRATION
------------------------------------------    
    `)
console.log(`
    📅 REGISTRATION DATE
    day : ${day}
    month : ${month}
    year : ${year}
    `)

console.log(`
    🕐 REPORT GENERATED
       Tahun : ${tahunIni}
       Bulan : ${bulanIni}
       Tanggal : ${tanggalIni}
       Hari : ${hariIni}
       waktu : ${jamIni}:${menitIni}
    `)

console.log(`
🕐 REPORT GENERATED
----------------------------------------    
    `)    
console.log(`📅 Report Date : ${formatDate(sekarang)}`);

console.log(`
🎲 LUCKY DICE
----------------------------------------    
    `)
console.log(`🎲 Lucky Dice : ${dice}`);
console.log(diceResult);