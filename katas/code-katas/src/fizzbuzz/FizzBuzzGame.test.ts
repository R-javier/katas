import { describe, it, expect } from "vitest";
import { FizzBuzzGame } from "./FizzBuzzGame";
import type { ReglaFizzBuzz } from "./FizzBuzzGame";
describe("FizzBuzzJuego - versión con reglas", () => {

    const reglas: ReglaFizzBuzz[] = [
        { label: "fizz", divisor: 3 },
        { label: "buzz", divisor: 5 }
    ];

    const juego = new FizzBuzzGame();

    it("devuelve el número cuando no aplica ninguna regla", () => {
        expect(juego.obtenerResultado(1, reglas)).toBe("1");
        expect(juego.obtenerResultado(2, reglas)).toBe("2");
    });

    it("devuelve fizz cuando aplica la regla correspondiente", () => {
        expect(juego.obtenerResultado(3, reglas)).toBe("fizz");
        expect(juego.obtenerResultado(13, reglas)).toBe("fizz");
    });

    it("devuelve buzz cuando aplica la regla correspondiente", () => {
        expect(juego.obtenerResultado(5, reglas)).toBe("buzz");
        expect(juego.obtenerResultado(52, reglas)).toBe("buzz");
    });

    it("devuelve fizzbuzz cuando aplican ambas reglas", () => {
        expect(juego.obtenerResultado(15, reglas)).toBe("fizzbuzz");
        expect(juego.obtenerResultado(35, reglas)).toBe("fizzbuzz");
    });

    it("genera una secuencia completa", () => {
        expect(juego.generar(5, reglas)).toEqual([
            "1",
            "2",
            "fizz",
            "4",
            "buzz"
        ]);
    });

});






// import {describe ,it, expect} from "vitest";
// import {FizzBuzzGame} from "./FizzBuzzGame"

// describe("FizzBuzzGame", () => {
//   it ("retorna '1' para el número 1", () => {
//     const fb = new FizzBuzzGame()
    
//     expect(fb.obtenerResultado(1)).toBe("1")
//   })

//   it("retorna fizz si es divisible por 3", () => {
//     const fb = new FizzBuzzGame();
//     expect(fb.obtenerResultado(3)).toBe("fizz")
//   })

//   it("retorna buzz si es divisible por 5", () => {
//     const fb = new FizzBuzzGame();
//     expect(fb.obtenerResultado(5)).toBe("buzz")
//   })

//   it("retorna fizzbuzz si contiene un 3 y un 5", () => {
//     const fb = new FizzBuzzGame()
//     expect(fb.obtenerResultado(53)).toBe("fizzbuzz")
//   })

//   it("retorna fizz si contiene un 3", () => {
//     const fb = new FizzBuzzGame()
//     expect(fb.obtenerResultado(13)).toBe("fizz")
//   })

//   it("retorna fizzbuzz si es divisible por 15", () => {
//     const fb = new FizzBuzzGame();
//     expect(fb.obtenerResultado(15)).toBe("fizzbuzz")
//   })

//   it("retorna buzz si contiene un 5", () => {
//     const fb = new FizzBuzzGame();
//     expect(fb.obtenerResultado(52)).toBe("buzz")
//   })

//   //mini test para generar(num)
//   it("genear resultados correctos hasta 5", () => {
//     const fb = new FizzBuzzGame()
//     console.log(fb.generar(5));
//     expect(fb.generar(5)).toEqual(["1","2","fizz", "4", "buzz"])
    
//   })
 
// })