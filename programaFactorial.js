const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function factorial(n) {
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

function pedirNumero() {
    rl.question("Ingresa un número para calcular el factorial: ", (entrada) => {
        const numero = Number(entrada);

        if (!isNaN(numero) && numero >= 0) {
            const fact = factorial(numero);
            console.log("El factorial de " + numero + " es: " + fact);
            pedirNumero();
        } else {
            console.log("Dato inválido. Debes ingresar un número.\n");
            pedirNumero(); 
        }
    });
}

pedirNumero();

