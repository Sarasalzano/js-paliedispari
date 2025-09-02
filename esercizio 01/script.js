/* Pari e Dispari
L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
Sommiamo i due numeri
Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
Dichiariamo chi ha vinto. */

//creo prompt user 
let userEvenOrOdd = prompt("Scegli un numero pari o un numero dispari");
let userNumber = parseInt(prompt("Scegli un numero da 1 a 5"));
console.log(userEvenOrOdd, userNumber);

//genero numero random da 1 a 5 per il computer
function computerNumber(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

//converto funzione in variabile
let numeroComputer = computerNumber(1,5);
console.log(numeroComputer);

//addiziono numero user e numero computer
let sum = numeroComputer + userNumber;
isSumEvenOrOdd(sum);

//creo funzione per stabilire la somma è pari o dispari
function isSumEvenOrOdd(sum) {
let result = false;
    if (sum % 2===0) {
        result = true;
        console.log("la somma è pari")
    } else {
        console.log("la somma è dispari")
    }
    return result;
}

