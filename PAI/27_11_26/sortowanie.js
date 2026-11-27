let tablica = [3,4,87,-1231,51,-531,-12,123,1234,-623];

let sortowanie = function(a,b){
    if (a<0) { // ujemne 
       if (b<0) { //ujemne ujemne
            return a-b;
       } else { //ujemne dodatnie
            return 1;
        
       } 
    } else { //dodatnie
        if (b>0) { //dodatnie dodatnie
            return a-b;
        } else { //dodatnie ujemne
            return -1;
     }   
    }
        
}

document.write(`Tablica przed sortowaniem: ${tablica}`);
document.write(`<br>Tablica po sortowaniu: ${tablica.sort(sortowanie)}`);