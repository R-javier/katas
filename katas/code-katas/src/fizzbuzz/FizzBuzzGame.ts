// export class FizzBuzzGame{
//     obtenerResultado(num : number): string{
//         let resultado = ""
//         if(num % 3 === 0 || num.toString().includes("3")) resultado += "fizz"
//         if(num % 5 === 0 || num.toString().includes("5")) resultado += "buzz"
//         return resultado || num.toString()
//     }

//     generar(num: number): string[]{
//         const resultados: string[] = []
//         for(let i = 1; i <= num; i++){
//             resultados.push(this.obtenerResultado(i))
//         }
//         return resultados
//     }
// }


export interface ReglaFizzBuzz{
    label: string;
    divisor: number;
}

export class FizzBuzzGame {
    obtenerResultado(num: number, reglas: ReglaFizzBuzz[]):string {
        let resultado = ""
        for (const regla of reglas) {
            resultado = this.evaluateAndResolver(num, resultado, regla.divisor, regla.label);
        }
        return resultado || num.toString()
    }
    evaluateAndResolver(num: number, resultado: string, divisor:number, label:string): string {
        if (num % divisor === 0 || num.toString().includes(String(divisor))) {
            return resultado + label
        }
        return resultado
    }
    generar(num: number, reglas: ReglaFizzBuzz[]): string[] {
        const resultados:  string[] = [];
        for (let i = 1; i <= num; i++) {
            resultados.push(this.obtenerResultado(i, reglas))
        }
        return resultados
    }
}
