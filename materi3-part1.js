console.log("===================================")
console.log("Materi 3 Part 1 - DATA MANIPULATION")
console.log("===================================")
//STRING MANIPULATION
const namaTokoh = "Prof. Dr. Ing. H. Bacharuddin Jusuf Habibie, FREng."
console.log({namaTokoh});
const namaTokohKecil = namaTokoh.toLowerCase();//jgn lupa () karna dia function
const namaTokohBesar = namaTokoh.toUpperCase();
console.log({namaTokohKecil, namaTokohBesar});
const namaPanggilan = namaTokoh.slice(36, 43);//(indexAwal, indexAkhir)
console.log({namaPanggilan});
const cekHaji = namaTokoh.includes("H.");//cek kata haji
if(cekHaji) {
    console.log('siap pak haji!!!');
} else {
    console.log('belum sempat haji, kuota di korupsi woi!!');
}
const namaTokohBaru = namaTokoh.replace("Bacharuddin", "Mmuhammad")
console.log({namaTokohBaru}) 
const namaSamaan = "Abu Abdillah bin Abu Ubaidillah bin Abu Sufyan";
const gantiSamaan = namaSamaan.replaceAll("Abu, Ibnu");
console.log({ namaSamaan, gantiSamaan });
//NUMBER MANIPULATION
const gajiTokoh = "350000"//berupa string
const nominalGaji = Number(gajiTokoh);//berubah menjadi integer
console.log({gajiTokoh, nominalGaji});
const saldoBelanja = "25000.678";//tipe desimal
const saldoDesimal = parseFloat(saldoBelanja);//berubah menjadi integer/float
console.log({saldoBelanja, saldoDesimal});
const tambahSaldo = saldoDesimal + 100000;//akan bug jika tdk di konversi
console.log({ tambahSaldo });
const formatSaldo = tambahSaldo.toFixed(3);//motong koma
console.log({ formatSaldo });
//sample angka2 pembulatan dgn fungsi math
const angkaX = Math.round(85,6);// yg terdekat (atas/bawah)
const angkaY = Math.floor(85,9);// ke bawah
const angkaZ = Math.ceil(85,1);// ke atas
console.log({ angkaX, angkaY, angkaZ });
//DATE MANIPULATION
const tanggalBaru = new Date();
const tanggalLokal = tanggalBaru.toLocaleString();
const tanggalString = tanggalBaru.toString();
console.log({ tanggalBaru, tanggalLokal, tanggalString });
const tahunIni = tanggalBaru.getFullYear(); // nomor tahun
const bulanIni = tanggalBaru.getMonth() + 1; //nomor bulan
const tanggalIni = tanggalBaru.getDate(); // nomor tanggal
//const hariIni = tanggalBaru.getDay(); // nomor hari
const hariIni = 5;
const daftarHariIndo = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const hariIndo = daftarHariIndo[hariIni];
const tanggalIndo = `${hariIndo}, ${tanggalIni}/${bulanIni}/${tahunIni}`;
console.log({ tanggalIndo, tanggalIni, bulanIni, tahunIni});
//format tanggal arab saudi (default: hijri, angka arab)
const saudiDate = new Intl.DateTimeFormat('ar-SA').format(tanggalBaru);
console.log({ saudiDate})