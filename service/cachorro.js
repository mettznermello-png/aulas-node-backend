export function somar(num1, num2) {
    if(isNaN(num1) || isNaN(num2)) {
        throw new Error("Por favor informar numeros")
}
    return num1 + num2
}

export function dividir(num1, num2) {
    if(isNaN(num1) || isNaN(num2)) {
        throw new Error("Favor informas só jesus")
    }
    if( num2 == 0 ) {
        throw new Error("Não é possivel por dividir por zero")
    }
    return num1 / num2
}

export function multiplicar(num1, num2) {
    if( isNaN(num1) || isNaN(num2)) {
        throw new Error("Favor apenas informar numerolandia do Didi")
    }
    return num1 * num2
}