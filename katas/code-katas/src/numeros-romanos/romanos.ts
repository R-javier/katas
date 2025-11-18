export interface ReglaRomana {
    valor: number;
    simbolo: string;
}

export class ConversorRomanos {
     reglas: ReglaRomana[] = [
        { valor: 1000, simbolo: "M" },
        { valor: 900, simbolo: "CM" },
        { valor: 500, simbolo: "D" },
        { valor: 400, simbolo: "CD" },
        { valor: 100, simbolo: "C" },
        { valor: 90, simbolo: "XC" },
        { valor: 50, simbolo: "L" },
        { valor: 40, simbolo: "XL" },
        { valor: 10, simbolo: "X" },
        { valor: 9, simbolo: "IX" },
        { valor: 5, simbolo: "V" },
        { valor: 4, simbolo: "IV" },
        { valor: 1, simbolo: "I" }
    ];

      validarEntrada(numero: unknown): void{
        //Se modificó de 'numero < 0'
        // if(numero < 0){
        //     throw new Error('El número debe ser positivo y menor que 4000')
        // }
        if (typeof numero !== "number" || !Number.isInteger(numero)) {
            throw new Error('Error tipo de dato: El valor no es un número válido')
        }

        if (numero < 0 || numero >= 4000) {
            throw new Error('El número debe ser positivo y menor que 4000')
        }
    }


    convertir(numero: unknown):string {
        this.validarEntrada(numero)
        let restante = numero as number
        let resultado = ""

        for (const {valor, simbolo} of this.reglas) {
            while (restante >= valor) {
                resultado += simbolo;
                restante -= valor;
            }
        }


        return resultado
        // //Pasa el 4
        // if(restante === 4){
        //     return "IV"
        // }
        // console.log(resultado);

        // //pasamos del 1 al 3
        // while(restante >= 1){
        //    resultado += "I";
        //    restante -= 1
        // }
        // console.log(resultado);
        // return resultado

    }

  
}