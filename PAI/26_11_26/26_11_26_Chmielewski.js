const liczby_ini =new Set([2,12,3,34,5,2,5]);
// dlugosc to .size do obiektow
// [...obiekt] zmienia obiekt w tablice
document.write(`<br>rozsmiar ob Set(): ${liczby_ini.size}`);
const liczby_ini_tab = [...liczby_ini];
document.write(`<br>rozsmiar Set() jako tablica:  ${liczby_ini_tab.length}`);

// jak Math.min / max przed tablica daj ... rozproszenia i dziala (tablica nie daje rady i zwraca NaN)
// document.write(Math.min(...liczby_ini_tab));


const n = 10, a = -10, b= 100;
// !!!OBIEKT NIE MA POWTORZEN
liczby = new Set();
while(liczby.size < n){
    liczby.add(Math.floor(Math.random()*(b-a)+a));
}
const tablica = [...liczby];
document.write(`<br>Tablica bez powtorzen: ${tablica}`);

let czy_zero = liczby.has(0); // jak niema to false jak ma to true
document.write(`<br>Czy obiekt ma 0?: ${czy_zero}`);

liczby_ini.delete(34);
document.write(`<br> rozmiar obiektu po usuneiciu liczby 34:  ${liczby_ini.size}`);

liczby_ini.clear(); //czysci obiekt
document.write(`<br> rozmiar obiektu po wyczyszczeniu:  ${liczby_ini.size}`);

let nparz_obiekt =new Set();

liczby_ini.forEach(function(i) {
    if(i%2) {
        nparz_obiekt.add(i);
        };
});

document.write("<br> obiekt nieparzystych z liczby_ini: " + [...nparz_obiekt]);
let dublerzy = [1,1,1,1,1,1,2,2,3,4,5,6]
let bez_dub =new Set(dublerzy);
document.write("<br> Bez dublerow: " + [...bez_dub]);
