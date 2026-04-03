import { sumar, restar, multiplicar, dividir as divide, Math} from "./math.js";

console.log("Hello World");

let num1 = 2;
let num2 = 2;

let result = divide(num1, num2);
document.getElementById("result").innerHTML += result;

const matematicas = new Math();
let result2 = matematicas.double(num1);
document.getElementById("math").innerHTML += result2;