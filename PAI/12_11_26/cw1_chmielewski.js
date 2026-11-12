

let lista = [4,2,16,7,8,1,7,1,]

let suma_ind = 0;
// w for in index zawszxe bedzie napisem wiec wynik = 001234567
for (const i in lista) {
    suma_ind+=i;

};
//alert(suma_ind);

// number(i)  zmienia na liczby napis
// parseInt(i)  robi liczbe 
suma_ind = 0;
for (const i in lista) {
    suma_ind+=parseInt(i);

};
//alert(suma_ind);

//alert(Math.max(1,2,0,-15,12,412));
// alert(Math.min(1,2,0,-15,12,412));

// alert(Math.max(lista)); nie dziala
// alert(Math.max(...lista)); dziala (poda najwiekszy element listy)

const liczby = [1,241,4124,15,136,31614,6134,1,135,2,4,6,8,100,123];
// sortuje liczby najpiew parzyste rosnaco , potem nieparzyste
function umbro(a,b){
    if (a%2==0) {
        if (b%2==0) {
            return a-b; // parzysta,parzysta sortuje je rosnaco

            
        } else {
            return -1; //parzysta nieparzysta return -1 nie sortuje
            
        }
    } else {
        if (b%2==0) {
            return 1; // nieparzysta parzysta return 1 sortuje
        } else {
            return a-b; //nieparzysta nieparzysta sortuje je rosnaco
            
        }
        
    }
};

liczby.sort(umbro);
alert(liczby);