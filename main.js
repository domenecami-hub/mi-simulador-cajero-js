const SALDO = 50000;
const MAX_OPERACIONES = 5;
let saldoDisponible = SALDO;
let operaciones = 0;
let operacionFinalizada = false;


while (operaciones < MAX_OPERACIONES && !operacionFinalizada) {
    let operacion = parseInt(prompt( "1. Consultar saldo\n" +"2. Retirar dinero\n" +"3. Salir"));
    operaciones++;
    switch (operacion) {
        case 1:
            console.log(`Su saldo es: $${saldoDisponible}`);
            break;
        case 2:
            let retiro = parseInt(prompt("¿Cuánto desea retirar?"));
            if (retiro > saldoDisponible) {
                console.log("Fondos insuficientes.");
            } else {
                saldoDisponible -= retiro;
                console.log(`Retiro exitoso. Saldo: $${saldoDisponible}`);
            }
            break;
        case 3:
            console.log("Gracias por utilizar el cajero.");
            operacionFinalizada = true;
            break;
        default:
            console.log("Opción incorrecta.")
    }
    
}
if (operaciones === MAX_OPERACIONES) {
    console.log("Se alcanzó el límite de operaciones.");
}