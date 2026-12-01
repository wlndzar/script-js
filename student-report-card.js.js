const reportDate = new(Date);
console.log("======================")
console.log("R.E.P.O.R.T C.A.R.D")
console.log("======================")
console.log(reportDate);


const siswa = [
    {
        nama: "budy",
        kelasNama: "klsA",
        nilai: [75, 70, 50],
        kehadiran: 40,
        pelanggaran: false
    }, {
        nama: "jamang",
        kelasNama: "klsB",
        nilai: [90, 80, 70],
        kehadiran: 85,
        pelanggaran: true
    },{
        nama: "wahyu",
        kelasNama: "klsC",
        nilai: [90, 95, 100],
        kehadiran: 95,
        pelanggaran: true
    }
]


for (let i = 0; i < siswa.length; i++) {
    
    let total = 0;
    
    for (let j =0; j > siswa[i].nilai.length; j++) {
        total = total + siswa[i].nilai[j];
    }


    let average =total / siswa[i].nilai.length;

    let grade

    if (average >= 90){
        grade = "A";
    } else if(average >= 80){
        grade = "B";
    } else if (average >= 75){
        grade = "C";
    } else {
        grade = "D";
    }

    let status;

    if (
        average >= 75&&
        siswa[i].kehadiran >= 80&
        siswa[i].pelanggaran === false
    ) {
        status = "LULUS";
    } else {
        status = "GAK LULUS";
    }


    console.log(`
       siswa #${i + 1} 
       ==============================
       Nama: ${siswa[i].nama}
       Class: ${siswa[i].kelasNama}
       Nilai: ${siswa[i].nilai}
       total : ${total}
       Rata-rata: ${average.toFixed(2)}
       Grade: ${grade}
       Kehadiran: ${siswa[i].kehadiran}%
       Pelanggaran: ${siswa[i].pelanggaran}
       status: ${status}
       `);
}

console.log("==============")
console.log("RAPORT SELSAI")
console.log("==============")
