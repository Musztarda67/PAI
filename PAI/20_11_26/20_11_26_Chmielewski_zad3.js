/*
Zadanie 3
Polecenia:
    1. Utwórz tablicę samych imion i wypisz jej zawartość
    2. Znajdź wszystkich pracowników działu IT, wypisz imię i pensję.
    3. Znajdź pierwszego pracownika zarabiającego ponad 8000 zł, wypisz wszystkie jego dane.
    4. Sprawdź, czy ktoś zarabia mniej niż 5000 zł, wypisz TAK/NIE
    5. Oblicz sumę wszystkich pensji i wypisz ją na stronie
    6. Oblicz średnią pensję, wypisz na stronie wartość zaokrągloną do liczby całkowitej (zgodnie z regułami zaokrąglania liczb)
    */

const pracownicy = [
{ imie: "Anna", dzial: "IT", pensja: 7000 },
{ imie: "Jan", dzial: "HR", pensja: 5500 },
{ imie: "Piotr", dzial: "IT", pensja: 9000 },
{ imie: "Ola", dzial: "Ksiegowosc", pensja: 6500 }
];

// 1. Utwórz tablicę samych imion i wypisz jej zawartość
let tablica_imion = [];

tablica_imion = pracownicy.map(function(i){
    return i.imie;
})
document.write(`TABLICA SAMYCH IMION: ${tablica_imion}<BR>`);

//2. Znajdź wszystkich pracowników działu IT, wypisz imię i pensję.
let tablica_it = [];

for (const element of pracownicy) {
    if (element.dzial === "IT") {
        tablica_it.push(`${element.imie} ${element.pensja}`);   
    } 
}
document.write(tablica_it);

//3. Znajdź pierwszego pracownika zarabiającego ponad 8000 zł, wypisz wszystkie jego dane.
let pierwszy_bogacz = [];
pracownicy.find(function(params) {
    if (params.pensja >8000) {
        return pierwszy_bogacz.push(`${params.imie} ${params.dzial} ${params.pensja}`)     
    }
    
})
document.write(`<br>Pierwsza osoba zarabiajaca ponad 8000zl: ${pierwszy_bogacz}`);