let uczen = { 
    imie: "Adam",
    wiek: 18,
    klasa: "4ti",
    sr_ocen: 1.25
};


let numeryczne = [] , nienumeryczne = [];


for (const klucz in uczen) { 
    if (typeof uczen[klucz] === "number") { //jezeli typ wartosci to number to wykonaj
        numeryczne.push(`klucz: ${klucz} | wartosc: ${uczen[klucz]}`);
        
    }

};
// alert(numeryczne.join(" *** "));



for (const klucz in uczen) {
    if (typeof uczen[klucz] !== "number") { //jezeli typ wartosci to nie numer to wykonaj
        nienumeryczne.push(`klucz: ${klucz} | wartosc: ${uczen[klucz]}`);
        
    }

};
// alert(nienumeryczne.join(" *** "));



let tab_par = Object.entries(uczen); // tworzy z kazdego klucz:wartosc 2 elementowa tablice [wartosc1,wartosc2]

for (const element of tab_par) {
    document.write(`<br>${element}`);
};

let klasa = [ // tworzy tablice obiektow
{imie: "AB", wiek: 18},
{imie: "Sitko", wiek: 67},
{imie: "Szymek", wiek: 12},
{imie: "Przekał", wiek: 29},
{imie: "Okał", wiek: 14},
{imie: "Adam_legenda", wiek: 420}
];

let imiona = klasa.map(function(a){ //stworz tablice kazdy element: funkcja zwroc wartosc indexu o nazwie imie
    return a.imie;
});
// alert(imiona);


/*
let pelnoletnosc = klasa.map(function(a){ 
    if (a.wiek >= 18) {
        return a.imie; 
    }
});

alert(pelnoletnosc);
*/

let pelnoletnosc = [];
for (const element of klasa) {
    if (element.wiek >= 18) {
        pelnoletnosc.push(element.imie);

    };
};
// alert(pelnoletnosc.join("   "));

// to bez
// let pelnoletnosc1 = klasa.filter(function(a){ 
//         return a.wiek >= 18;
// });
// alert(pelnoletnosc1);



// albo rozumiesz, albo nie, ja rozumiem
let pelnoletnosc2 = klasa.filter(function(a){ 
        return a.wiek >=18;
});
let pelnoletnosc3 = pelnoletnosc2.map(function(a){ 
        return a.imie;
});

alert(pelnoletnosc3);
let suma_wieku = 0;
for (const element of klasa) {
    suma_wieku+= element.wiek
    
}

alert(Math.floor(suma_wieku/klasa.length)); // srednia w dol
alert(Math.ceil(suma_wieku/klasa.length)); // srednia w gore

