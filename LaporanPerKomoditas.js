let dataPanen = JSON.parse(localStorage.getItem("dataPanen")) || [];

let chart1, chart2;

function konversiKeKg(item){
let jumlah = Number(item.jumlah);
if(item.satuan === "Ton"){
jumlah = jumlah * 1000;
}
return jumlah;
}

function renderData(filter="semua"){

let filtered = dataPanen;

if(filter !== "semua"){
filtered = dataPanen.filter(d => d.komoditas === filter);
}

// TOTAL
let totalData = filtered.length;
let totalPanen = 0;
let komoditasCount = {};
let totalPerKomoditas = {};

filtered.forEach(item=>{

let kg = konversiKeKg(item);

totalPanen += kg;

komoditasCount[item.komoditas] = (komoditasCount[item.komoditas] || 0) + 1;

totalPerKomoditas[item.komoditas] = (totalPerKomoditas[item.komoditas] || 0) + kg;

});

document.getElementById("totalData").innerText = totalData;

// tampil otomatis
if(totalPanen >= 1000){
document.getElementById("totalPanen").innerText = (totalPanen/1000).toFixed(2) + " Ton";
}else{
document.getElementById("totalPanen").innerText = totalPanen + " Kg";
}

// komoditas terbanyak
let max = 0;
let komoditasTerbanyak = "-";

for(let k in komoditasCount){
if(komoditasCount[k] > max){
max = komoditasCount[k];
komoditasTerbanyak = k;
}
}

document.getElementById("komoditasTerbanyak").innerText = komoditasTerbanyak;


// ===== GRAFIK 1 =====
let labels1 = Object.keys(totalPerKomoditas);
let data1 = Object.values(totalPerKomoditas);

if(chart1) chart1.destroy();

chart1 = new Chart(document.getElementById("grafikKomoditas"),{
type:'bar',
data:{
labels:labels1,
datasets:[{
label:"Total Panen (Kg)",
data:data1
}]
}
});


// ===== GRAFIK 2 =====
let labels2 = filtered.map((d,i)=> "Data " + (i+1));
let data2 = filtered.map(item => konversiKeKg(item));

if(chart2) chart2.destroy();

chart2 = new Chart(document.getElementById("grafikPanen"),{
type:'line',
data:{
labels:labels2,
datasets:[{
label:"Panen (Kg)",
data:data2
}]
}
});

}

// FILTER
document.getElementById("filterKomoditas").addEventListener("change", function(){
renderData(this.value);
});

// LOAD
renderData();