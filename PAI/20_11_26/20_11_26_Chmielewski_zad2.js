/*
Zadanie 2- Sklep internetowy  (data_Nazwisko_zad2.js  oraz 
do_ data_Nazwisko_zad2.html)
W sklepie internetowym zapisano liczbę sprzedanych sztuk produktów:
const sprzedaz = {
chleb: 23,
mleko: 17,
maslo: 9,
ser: 15,
jablka: 31
};
Polecenia
    1. Wyświetl wszystkie produkty wraz z liczbą sprzedanych sztuk.
    2. Znajdź produkty, których sprzedaż była większa niż 20 sztuk.
    3. Oblicz łączną sprzedaż.
    4. Znajdź najpopularniejszy produkt.
*/

const sprzedaz = {
chleb: 23,
mleko: 17,
maslo: 9,
ser: 15,
jablka: 31
};

document.write(`SKLEP INTERNETOWY<BR><BR>`);
document.write(`LICZBA SPRZEDANYCH SZTUK KAZDEGO PRODUKTU: <BR>`)
for (const key in sprzedaz) {
    document.write(`${key}:${sprzedaz[key]}<br>`);

    
    
}
document.write(`____________________________________<BR>`);
//    2. Znajdź produkty, których sprzedaż była większa niż 20 sztuk.
document.write(`TYCH PRODUKTOW SPRZEDANO PONAD 20 SZTUK: <BR>`);
for (const key in sprzedaz) {
    if(sprzedaz[key] > 20){
        document.write(`${key} `);

    }
    
    
    
}
document.write(`<BR>____________________________________<BR>`);
// 3. Oblicz łączną sprzedaż.
document.write(`TYLE LACZNIE SPRZEDANO PRODUKTOW: <BR>`);
let laczna_sprzedaz = 0;
for (const i in sprzedaz) {
    laczna_sprzedaz+=sprzedaz[i];
}
document.write(`${laczna_sprzedaz}<br>`);
document.write(`____________________________________<BR>`);
// 4. Znajdź najpopularniejszy produkt.
document.write(`NAJPOPULARNIEJSZYM PRODUKTEM JEST: <BR>`);
let najpopularniejszy, wartosc = 0;


for (const key in sprzedaz) {
    if (sprzedaz[key]>wartosc) {
        najpopularniejszy = key;
        wartosc = sprzedaz[key]
        
    }
}document.write(`${najpopularniejszy}:${wartosc}`);
