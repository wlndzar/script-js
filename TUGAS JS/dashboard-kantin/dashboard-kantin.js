const tabledata = [
    {
        id: 1,
        tanggal: "2026-10-01",
        produk: "Nasi Goreng",
        kategori: "Makanan",
        terjual: 38,
        omzet: 380000
    },
    {
        id: 2,
        tanggal: "2026-10-01",
        produk: "Mie Ayam",
        kategori: "Makanan",
        terjual: 23,
        omzet: 184000
    },
    {
        id: 3,
        tanggal: "2026-10-02",
        produk: "Nasi Uduk",
        kategori: "Makanan",
        terjual: 23,
        omzet: 161000
    },
    {
        id: 4,
        tanggal: "2026-10-02",
        produk: "Air Mineral",
        kategori: "Minuman",
        terjual: 34,
        omzet: 136000
    },
    {
        id: 5,
        tanggal: "2026-10-03",
        produk: "Es Teh Manis",
        kategori: "Minuman",
        terjual: 42,
        omzet: 126000
    }
];

function updateSummary() {
const totalOmzet = tabledata.reduce(
    function (total, item) {
    return total + item.omzet;
    },
     0
);

const totalTerjual = tabledata.reduce(
    function (total, item) {
        return total + item.terjual;
    },
     0
);

const totalTransaksi = tabledata.length;

document.querySelector("#kOmzet").textContent =
    "Rp " + totalOmzet.toLocaleString("kOmzet");

document.querySelector("#kItem").textContent =
    totalTerjual.toLocaleString("kItem");

document.querySelector("#kTrx").textContent =
    totalTransaksi.toLocaleString("kTrx");
};

let selectedKategori = [];
let tanggalTerakhir = [];

const $kategoriResult = document.querySelector("#kategori-result");
function formatTanggal(date) {
    const tahun = date.getFullYear();

    const bulan = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const hari = String(
        date.getDate()
    ).padStart(2, "0");

    return `${tahun}-${bulan}-${hari}`;
}

const ctx = document.getElementById("cDn");
const itemChart = new Chart(ctx, {
    type: "doughnut",

    data: {
        labels: [],
        datasets: [{
            label: "Item Terjual",
            data: []
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

const crz = document.getElementById("cBar");
const omzetChart = new Chart(crz, {
    type: "bar",

    data: {
        labels: [],
        datasets: [{
            label: "Omzet",
            data: []
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
            y: {
                beginAtZero: true,

                ticks: {
                    callback: function (value) {
                        return "Rp " +
                            value.toLocaleString("id-ID");
                    }
                }
            }
        }
    }
});


function updateItemChart(
    tanggalMulai = null,
    tanggalAkhir = null
) {

    const itemPerKategori = {};

    tabledata.forEach(function (item) {

        
        const kategoriSesuai =
            selectedKategori.length === 0 ||
            selectedKategori.includes(item.kategori);

        let tanggalSesuai = true;

        if (tanggalMulai && tanggalAkhir) {

            const tanggalAwalString =
                formatTanggal(tanggalMulai);

            const tanggalAkhirString =
                formatTanggal(tanggalAkhir);

            tanggalSesuai =
                item.tanggal >= tanggalAwalString &&
                item.tanggal <= tanggalAkhirString;
        }
        if (
            kategoriSesuai &&
            tanggalSesuai
        ) {

            if (
                !itemPerKategori[item.kategori]
            ) {
                itemPerKategori[item.kategori] = 0;
            }

            itemPerKategori[item.kategori]
                += item.terjual;
        }
    });

    itemChart.data.labels =
        Object.keys(itemPerKategori);

    itemChart.data.datasets[0].data =
        Object.values(itemPerKategori);

    itemChart.update();
}

function updateOmzetChart(
    tanggalMulai,
    tanggalAkhir
) {
    if (
        !tanggalMulai ||
        !tanggalAkhir
    ) {
        return;
    }
    tanggalTerakhir = [
        tanggalMulai,
        tanggalAkhir
    ];


    const omzetPerHari = {};

    let tanggal =
        new Date(tanggalMulai);

    while (
        tanggal <= tanggalAkhir
    ) {

        const tanggalString =
            formatTanggal(tanggal);

        omzetPerHari[tanggalString] = 0;

        tanggal.setDate(
            tanggal.getDate() + 1
        );
    }

    tabledata.forEach(function (item) {

        const kategoriSesuai =
            selectedKategori.length === 0 ||
            selectedKategori.includes(
                item.kategori
            );


        if (
            omzetPerHari[item.tanggal]
            !== undefined &&
            kategoriSesuai
        ) {

            omzetPerHari[item.tanggal]
                += item.omzet;
        }
    });

    omzetChart.data.labels =
        Object.keys(omzetPerHari);

    omzetChart.data.datasets[0].data =
        Object.values(omzetPerHari);

    omzetChart.update();
}

const table = new Tabulator(
    "#tProd",
    {
        height: 205,

        data: tabledata,

        layout: "fitColumns",

        columns: [

            {
                title: "Produk",
                field: "produk",

                headerFilter: "input",

                headerFilterPlaceholder:
                    "Cari produk..."
            },

            {
                title: "Kategori",
                field: "kategori"
            },

            {
                title: "Terjual",
                field: "terjual",

                hozAlign: "right"
            },

            {
                title: "Omzet",
                field: "omzet",

                hozAlign: "right",

                formatter: "money",

                formatterParams: {
                    decimal: ",",
                    thousand: ".",
                    symbol: "Rp ",
                    symbolAfter: false
                }
            },

            {
                title: "Aksi",

                width: 60,

                hozAlign: "center",

                formatter: function () {
                    return "🗑️";
                },

                cellClick: function (e, cell) {

                    const data =
                        cell.getRow().getData();


                    Swal.fire({
                        title: "Hapus produk?",

                        text:
                            `Kamu yakin ingin menghapus "${data.produk}"?`,

                        icon: "warning",

                        showCancelButton: true,

                        confirmButtonText:
                            "Hapus",

                        cancelButtonText:
                            "Batal"

                    }).then(function (result) {

                        if (
                            result.isConfirmed
                        ) {

                            cell
                                .getRow()
                                .delete();


                            Swal.fire({
                                title: "Berhasil!",

                                text:
                                    `${data.produk} berhasil dihapus.`,

                                icon: "success",

                                timer: 1500,

                                showConfirmButton: false
                            });
                        }
                    });
                }
            }
        ]
    }
);

new TomSelect(
    "#fKat",
    {

        persist: false,

        create: false,

        plugins: [
            "remove_button"
        ],

        placeholder:
            "Pilih kategori",


        onChange: function (values) {

            selectedKategori =
                values;
            $kategoriResult.textContent =
                values.length
                    ? `Dipilih: ${values.join(", ")}`
                    : "Belum ada pilihan";
            if (
                values.length === 0
            ) {

                table.clearFilter();

            } else {

                table.setFilter(
                    function (data) {

                        return values.includes(
                            data.kategori
                        );
                    }
                );
            }
            if (
                tanggalTerakhir.length === 2
            ) {

                updateOmzetChart(
                    tanggalTerakhir[0],
                    tanggalTerakhir[1]
                );

                updateItemChart(
                    tanggalTerakhir[0],
                    tanggalTerakhir[1]
                );

            } else {

                updateItemChart();
            }
        }
    }
);

new flatpickr(
    "#fDate",
    {

        mode: "range",

        dateFormat: "d-F-y",

        locale: "id",


        onChange: function (
            selectedDates
        ) {

            if (
                selectedDates.length < 2
            ) {
                return;
            }


            const tanggalMulai =
                selectedDates[0];

            const tanggalAkhir =
                selectedDates[1];


            updateOmzetChart(
                tanggalMulai,
                tanggalAkhir
            );


            updateItemChart(
                tanggalMulai,
                tanggalAkhir
            );
        }
    }
);


updateItemChart();

updateOmzetChart(
    new Date("2026-10-01"),
    new Date("2026-10-03")
);

updateSummary();