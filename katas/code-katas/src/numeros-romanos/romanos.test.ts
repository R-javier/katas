import { describe, expect, it } from "vitest"
import { ConversorRomanos } from "./romanos"


const conversor = new ConversorRomanos()
describe("Conversión de números a romanos", () => {
   
    it('debería devolver "I" cuando el número es 1', () => {
        expect(conversor.convertir(1)).toBe("I")
    })

    it('debería devolver "II" cuando el número es 2', () => {
        expect(conversor.convertir(2)).toBe("II")
    })

    it('debería devolver "II" cuando el número es 3', () => {
        expect(conversor.convertir(3)).toBe("III")
    })

    it('debería devolver "IV" cuando el número es 4', () => {
        expect(conversor.convertir(4)).toBe("IV")
    })

    it('debería devolver "V" cuando el número es 5', () => {
        expect(conversor.convertir(5)).toBe("V")
    })

    it('debería devolver "VI" cuando el número es 6', () => {
        expect(conversor.convertir(6)).toBe("VI")
    })
    it('debería devolver "VII" cuando el número es 7', () => {
        expect(conversor.convertir(7)).toBe("VII")
    })
    it('debería devolver "VIII" cuando el número es 8', () => {
        expect(conversor.convertir(8)).toBe("VIII")
    })
    it('debería devolver "X" cuando el número es 10', () => {
        expect(conversor.convertir(10)).toBe("X")
    })
    it('debería devolver "IX" cuando el número es 9', () => {
        expect(conversor.convertir(9)).toBe("IX")
    })
    it('debería devolver "L" cuando el número es 50', () => {
        expect(conversor.convertir(50)).toBe("L")
    })
    it('debería devolver "XL" cuando el número es 40', () => {
        expect(conversor.convertir(40)).toBe("XL")
    })

    it('debería devolver "C" cuando el número es 100', () => {
        expect(conversor.convertir(100)).toBe("C")
    })

    it('debería devolver "XC" cuando el número es 90', () => {
        expect(conversor.convertir(90)).toBe("XC")
    })
    it('debería devolver "D" cuando el número es 500', () => {
        expect(conversor.convertir(500)).toBe("D")
    })

    it('debería devolver "CD" cuando el número es 400', () => {
        expect(conversor.convertir(400)).toBe("CD")
    })

    it('debería devolver "M" cuando el número es 1000', () => {
        expect(conversor.convertir(1000)).toBe("M")
    })

    it('debería devolver "CM" cuando el número es 900', () => {
        expect(conversor.convertir(900)).toBe("CM")
    })

    it('debería devolver "CCCXV" cuando el número es 315', () => {
        expect(conversor.convertir(315)).toBe("CCCXV")
    })

    it('debería devolver "MCMXXV" cuando el número es 1925', () => {
        expect(conversor.convertir(1925)).toBe("MCMXXV")
    })

    it('debería devolver ("") cuando el número es 0', () => {
        expect(conversor.convertir(0)).toBe("")
    })

    it('debería lanzar un error si el número es negativo', () => {
        expect(() => conversor.convertir(-1)).toThrow("El número debe ser positivo y menor que 4000")
    })

    it('debería lanzar un error si el número es igual o mayor que 4000', () => {
        expect(() => conversor.convertir(4000)).toThrow("El número debe ser positivo y menor que 4000")
        expect(() => conversor.convertir(5000)).toThrow("El número debe ser positivo y menor que 4000")
    })

     it('debería rechazar valores que no sean números enteros válidos', () => {
        const mensajeError = "Error tipo de dato: El valor no es un número válido"
        expect(() => conversor.convertir("abc")).toThrow(mensajeError)
        expect(() => conversor.convertir(2.2)).toThrow(mensajeError)
    })
})

