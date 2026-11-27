/*
Zadanie_1: Unikalne numery losów
W loterii sprzedano losy o numerach:
const losy = [105, 210, 105, 312, 444, 210, 531, 444, 777, 312];
Napisz program, który:
    1. Utworzy obiekt Set zawierający tylko unikalne numery losów. Wypisz na stronie zawartość tego obiektu
    2. Sprawdzi, ile różnych losów zostało sprzedanych i od nowego wiersza wypisz tę liczbę poprzedzając odpowiednim komunikatem.
    3. Obliczy, ile było duplikatów i tę liczbę wypisze od nowego wiersza poprzedzając odpowiednim komunikatem.
    4. Sprawdzi, czy sprzedano los o numerze 777. Jeśli tak, to wypisz od nowego wiersza: Los 777 został sprzedany. Jeśli nie, to wypisz: Los 777 nie został sprzedany.
    5. Doda nowy los o numerze 888. Skrypt od nowego wiersza wypisze nową zawartość obiektu.
    6. Usunie los o numerze 210. Skrypt od nowego wiersza wypisze nową zawartość obiektu.
    7. Wypisze rosnąco wszystkie numery losów, które zawiera obiekt po realizacji wszystkich powyższych poleceń.
    */
const losy = [105, 210, 105, 312, 444, 210, 531, 444, 777, 312];
let obiekt_losy = new Set(losy);
document.write(`Tablica losy: ${losy}`);
//1 Pamietaj o [] przy konwertowaniu!
document.write(`Tablica losy bez dublerow: ${[...obiekt_losy]}`);
//2 
let rozne_losy = 0;
obiekt_losy.forEach(function(el){
    rozne_losy++
});
document.write(`<br>Tyle roznych losow zostalo wylosowane: ${rozne_losy}`);
//3 
document.write(`<br> W tablicy bylo tyle duplikatow: ${losy.length - obiekt_losy.size}`);
//4 
let czy_777 = obiekt_losy.has(777);
if (czy_777) {
    document.write(`<br>Sprzedano los o numerze 777`);
    
} else {
    document.write(`<br>Nie sprzedano losu o numerze 777`);
}
//5
obiekt_losy.add(888);
document.write(`<br> Obiekt losy po dodaniu losu 888: ${[...obiekt_losy]}`);
//6
obiekt_losy.delete(210);
document.write(`<br> Obiekt losy po usunieciu numeru 210: ${[...obiekt_losy]}`);
//7
let rosnaco = function(a,b){
    return a-b;
}

document.write(`<br>Posortowany obiekt rosnaco po wsyzstkich zmianach: ${[...obiekt_losy].sort(rosnaco)}`);