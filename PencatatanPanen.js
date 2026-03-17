// mengambil data dari localStorage
let dataPanen = JSON.parse(localStorage.getItem("dataPanen")) || [];

// mengambil elemen HTML
const form = document.getElementById("panenForm");
const tabel = document.getElementById("tabelPanen");

// fungsi menampilkan data ke tabel
function tampilkanData(){

tabel.innerHTML = "";

dataPanen.forEach((item,index)=>{

let baris = `
<tr>
<td>${item.tanggal}</td>
<td>${item.petani}</td>
<td>${item.komoditas}</td>
<td>${item.jumlah} ${item.satuan}</td>
<td>${item.lokasi}</td>
<td>
<button class="delete-btn" onclick="hapusData(${index})">
Hapus
</button>
</td>
</tr>
`;

tabel.innerHTML += baris;

});

}


// event ketika form disubmit
form.addEventListener("submit", function(e){

e.preventDefault();

// mengambil nilai input
let tanggal = document.getElementById("tanggal").value;
let petani = document.getElementById("petani").value;
let komoditas = document.getElementById("komoditas").value;
let jumlah = document.getElementById("jumlah").value;
let satuan = document.getElementById("satuan").value;
let lokasi = document.getElementById("lokasi").value;


// membuat object data
let data = {

tanggal: tanggal,
petani: petani,
komoditas: komoditas,
jumlah: jumlah,
satuan: satuan,
lokasi: lokasi

};


// memasukkan data ke array
dataPanen.push(data);


// simpan ke localStorage
localStorage.setItem("dataPanen", JSON.stringify(dataPanen));


// reset form
form.reset();


// tampilkan ulang tabel
tampilkanData();

});


// fungsi hapus data
function hapusData(index){

dataPanen.splice(index,1);

localStorage.setItem("dataPanen", JSON.stringify(dataPanen));

tampilkanData();

}


// menampilkan data saat halaman dibuka
tampilkanData();