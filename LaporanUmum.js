let dataPanen = JSON.parse(localStorage.getItem("dataPanen")) || [];

let totalData = dataPanen.length;

let totalPanen = 0;

let komoditasCount = {};

dataPanen.forEach(item => {

let jumlah = Number(item.jumlah);

if(item.satuan === "Ton"){
    jumlah = jumlah * 1000; // konversi ke Kg
}

totalPanen += jumlah;

if(!komoditasCount[item.komoditas]){
komoditasCount[item.komoditas] = 0;
}

komoditasCount[item.komoditas]++;

});


document.getElementById("totalData").innerText = totalData;

document.getElementById("totalPanen").innerText = totalPanen + " Kg";


let komoditasTerbanyak = "-";
let max = 0;

for(let k in komoditasCount){

if(komoditasCount[k] > max){

max = komoditasCount[k];
komoditasTerbanyak = k;

}

}

document.getElementById("komoditasTerbanyak").innerText = komoditasTerbanyak;



let labels = [];
let jumlah = [];

dataPanen.forEach(item=>{

labels.push(item.komoditas);
let jml = Number(item.jumlah);

if(item.satuan === "Ton"){
    jml = jml * 1000;
}

jumlah.push(jml);

});


new Chart(document.getElementById("grafikPanen"),{

type:'bar',

data:{

labels:labels,

datasets:[{

label:"Jumlah Panen",

data:jumlah

}]

}

});