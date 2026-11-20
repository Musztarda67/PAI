/*
Zadanie 1- Sklep internetowy  (data_Nazwisko_zad1.js  oraz do_ data_Nazwisko_zad1.html)
Masz listę cen produktów:
const ceny = [19.99, 45.50, 12.00, 89.90, 150.00, 35.20];
Wykonaj uzyskane wyniki przedstaw na stronie internetowej w czytelnej formie:
    1. Utwórz tablicę cen po obniżce 10% (map()).
    2. Utwórz tablicę i wypisz tylko produkty droższe niż 40 zł (filter()).
    3. Sprawdź, czy istnieje produkt droższy niż 200 zł (some()).
    4. Sprawdź, czy wszystkie produkty kosztują więcej niż 10 zł (every()).
    5. Oblicz łączną wartość wszystkich produktów (reduce()).
    6. Znajdź pierwszą cenę większą od 100 zł (find()).
    */
let odp;
const ceny = [19.99, 45.50, 12.00, 89.90, 150.00, 35.20];
document.write(`Tablica ceny: ${ceny}<br><br>`);
let obnizka;

obnizka = ceny.map(function(element){
    return element*=0.9; //zamiast for of moze byc return (element*=0.9).toFixed(2);
});
// obnizka 1
document.write(`Cena po obnizce o 10%: `);
for (const element of obnizka) {
    document.write(element.toFixed(2) + " ");
    
}

// filter


let filtr_ceny = ceny.filter(function (element) {
    return element > 40;
    
});

document.write(`<br><br>Tylko produkty powyzej 40zl: ${filtr_ceny}`);

//

let some_ceny = ceny.some(function(element) {
    return element > 200;
    
})
if (some_ceny) {
    some_ceny = `Istnieje cena powyzej 200zl`;
    
} else {
    odp = `Nie stnieje cena powyzej 200zl`;
}
document.write(`<br><br>Czy istnieje produkt powyzej 200zl: ${odp}`);

//every


let every_ceny = ceny.every(function (element) {
    return element > 10;
    
});
if (every_ceny) {
    odp = `Kazdy produkt kosztuje ponad 10zl` 
    
}else{
    odp = `Nie wsyzstko produkty kosztuja ponad 10zl`
}
document.write(`<br><br>Czy kazdy produjkt kosztuje wiecej niz 10zl?: ${odp}`);

//reduce

let reduce_ceny = ceny.reduce(function(akumulator,element) {
    return akumulator + element;
    
});
document.write(`<br><br>Cena wszystkich produktow: ${reduce_ceny}`);

// find 

let find_ceny = ceny.find(function(params) {
    return params > 100;
    
});

document.write(`<br><br>Pierwsza cena powyzej 100zl: ${find_ceny}`);

