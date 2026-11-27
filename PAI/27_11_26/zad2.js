/*
Zadanie_2: Loginy użytkowników
Dana jest lista loginów użytkowników próbujących założyć konto (poniższa tablica):
const loginy = ["ania", "tomek", "ania", "kasia", "adam", "tomek", "ola" ];
    • wykryć duplikaty i je wypisać, czyli wypisać tylko te loginy, które wystąpiły więcej niż jeden raz.
    • utworzyć listę unikalnych loginów i wypisać tę listę.

    */
const loginy = ["ania", "tomek", "ania", "kasia", "adam", "tomek", "ola" ];
let loginy_bez = new Set();
let loginy_z = new Set();

for (const i of loginy) {
    if (loginy_bez.has(i)){
        loginy_z.add(i)
    }else{
        loginy_bez.add(i)
    };
};


document.write(`Wykryte duplikaty: ${[...loginy_z]}`);
document.write(`<BR>Unikalne loginy: ${[...loginy_bez]}`);
