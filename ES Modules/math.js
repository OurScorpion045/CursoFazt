export const sumar = (num1, num2) => {
    return num1 + num2;
}

export const restar = (num1, num2) => {
    return num1 - num2;
}

export const multiplicar = (num1, num2) => {
    return num1 * num2;
}

export const dividir = (num1, num2) => {
    if (num2 == 0) {
        return "Error, no es posible dividir un numero entre 0";
    }
    return num1 / num2;
}

export class Math {

    double = (num1) => {
        return num1**2;
    }
} 