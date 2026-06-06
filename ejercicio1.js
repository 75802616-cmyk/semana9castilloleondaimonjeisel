let a = 2;
let resultado;

try {
    resultado = 10 / a;
} catch (error) {
    console.error("Ocurrió un error en el cálculo:", error.message);
}

console.log("El resultado es:", resultado);