let a = 10;
let b = 0;
let resultado;

try {
    if (b === 0) {
        throw new Error("No se puede dividir por cero.");
    }
    
    resultado = a / b;
    console.log("El resultado es:", resultado);

} catch (error) {
    
    console.error("Error detectado:", error.message);
}