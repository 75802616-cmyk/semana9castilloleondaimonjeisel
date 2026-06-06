try {
    let numero = parseInt("hola");
    console.log(numero);
} catch (error) {
    console.error("Ocurrió un error inesperado al procesar el número:", error.message);
}