function sumar() {
    // Obtenemos los valores desde el formulario
    let numero1 = parseInt(document.getElementById("numero1").value);
    let numero2 = parseInt(document.getElementById("numero2").value);
    let operacion = document.getElementById("operacion").value;

    document.writeln("<h1>Calculadora</h1>");
    document.writeln("<br>El valor del primer número es: " + numero1);
    document.writeln("<br>El valor del segundo número es: " + numero2);

    // Realiza la operación que el usuario pidió
    if (operacion == "+") {
        let suma = numero1 + numero2;
        document.writeln("<br>La suma de " + numero1 + " + " + numero2 + " = " + suma);
    } else if (operacion == "-") {
        let resta = numero1 - numero2;
        document.writeln("<br>La resta de " + numero1 + " - " + numero2 + " = " + resta);
    } else if (operacion == "*") {
        let multiplicacion = numero1 * numero2;
        document.writeln("<br>La multiplicación de " + numero1 + " * " + numero2 + " = " + multiplicacion);
    } else if (operacion == "/") {
        let division = numero1 / numero2;
        document.writeln("<br>La división de " + numero1 + " / " + numero2 + " = " + division);
    } else if (operacion == "%") {
        let modulo = numero1 % numero2;
        document.writeln("<br>El módulo de " + numero1 + " % " + numero2 + " = " + modulo);
    } else {
        document.writeln("<br>Operación no válida. Usa +, -, *, / o %");
    }
}