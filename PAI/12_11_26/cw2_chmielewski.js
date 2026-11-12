let uczen = { 
    imie: "Adam",
    wiek: 18,
    klasa: "4ti",
    sr_ocen: 1.25
};

for (const key in uczen) {
    document.write(key + ":" + uczen[key] + "<br>");
}

let klucze = Object.keys(uczen); // tworzy tabele z kluczy obeitku klucz:wartosc


for (const element of klucze) {
    document.write(element + " ")
    
}
document.write("<br>");
let wartosci = Object.values(uczen); // tworzy tabele z wartosci obiektu klucz:wartosc

for (const element of wartosci) {
    document.write(element + " ")
    
}

let ile = Object.keys(uczen).length;
alert(ile);