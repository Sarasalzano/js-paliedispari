/* Palidroma
Chiedere all’utente di inserire una parola
Creare una funzione per capire se la parola inserita è palindroma */

//chiedo all'utente di inserire una parola
let userWord = prompt("Inserisci una parola");
//richiamo la funzione 
console.log(checkNomePalindromo(userWord));


//creo una funzione 
function checkNomePalindromo(userWord) {
    let palindromeWord = "";
    //creo valore booleano assegnandogli un valore false di default
    let isTheWordPalindrome = false;
    //creo un ciclo Iniziando a contare dall'ultima lettera della stringa
    for(i=userWord.length -1; i>=0; i--) {
    //creo una variabile che rappresenta l'ultima lettera della stringa
      let ultimaLettera = userWord[i];
     //costruisco la parola al contrario
      palindromeWord += ultimaLettera; 
    }
    //se la parola palindroma corrisponde alla parola dell'user, allora la parola palindroma è vera
    if (palindromeWord === userWord) {
        isTheWordPalindrome = true;
    }
    //Restituisco true se palindroma, false altrimenti
    return isTheWordPalindrome;
}










