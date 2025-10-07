function sumar(e) {
    //Obtenemos el valor del primer numero desde el formulario
    let numero1 = parseInt(document.getElementById("numero1").value);
    let numero2 = parseInt(document.getElementById("numero2").value);
    let operacion= document.getElementById("operacion").value;
    
    document.writeln("<h1>Valor de la suma de los dos numeros</h1>");
    document.writeln("<br>El valor del primer numero es: " + numero1);
    //Obtenemos el valor del segundo numero desde el formulario
    document.writeln("<br>El valor del segundo numero es: " + numero2);
    let suma=numero1 + numero2;
    //Raiz cuadrada
    let raiz=parseFloat(Math.sqrt(suma));
    document.writeln("<br>La suma de " +numero1+ " + " +numero2+ " = " + suma);
    document.writeln("<br>El valor de la raiz cuadrada de  " +suma+  " es: " + raiz);
    //hacer la operacion que diga el usuario}

    if(operacion=="-"){
        let resta=numero1-numero2;
        document.writeln("<br>El valor de la resta es: " + resta);
    }
    else if(operacion=="*"){
        let multiplicacion=numero1*numero2;
        document.writeln("<br>El valor de la multiplicacion es: " + multiplicacion);
    }
    else if(operacion=="/"){
        let division=numero1/numero2;
        document.writeln("<br>El valor de la division es: " + division);
    }
    else if(operacion=="+"){
        document.writeln("<br>El valor de la suma es: " + suma);
    }
    else if(operacion=="%"){
        let modulo=numero1%numero2;
        document.writeln("<br>El valor del modulo es: " + modulo);
    }
}