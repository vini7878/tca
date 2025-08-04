//% color=#FF8000 icon="\uf187" block="TCA9548A"
namespace TCA9548A {
    const TCA_ADDR = 0x70

    // Canal 0 → 0x01
    //% block="ativar canal 0 (0x01)"
    export function ativarCanal0(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x01, NumberFormat.UInt8BE)
    }

    // Canal 1 → 0x02
    //% block="ativar canal 1 (0x02)"
    export function ativarCanal1(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x02, NumberFormat.UInt8BE)
    }

    // Canal 2 → 0x04
    //% block="ativar canal 2 (0x04)"
    export function ativarCanal2(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x04, NumberFormat.UInt8BE)
    }

    // Canal 3 → 0x08
    //% block="ativar canal 3 (0x08)"
    export function ativarCanal3(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x08, NumberFormat.UInt8BE)
    }

    // Canal 4 → 0x10
    //% block="ativar canal 4 (0x10)"
    export function ativarCanal4(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x10, NumberFormat.UInt8BE)
    }

    // Canal 5 → 0x20
    //% block="ativar canal 5 (0x20)"
    export function ativarCanal5(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x20, NumberFormat.UInt8BE)
    }

    // Canal 6 → 0x40
    //% block="ativar canal 6 (0x40)"
    export function ativarCanal6(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x40, NumberFormat.UInt8BE)
    }

    // Canal 7 → 0x80
    //% block="ativar canal 7 (0x80)"
    export function ativarCanal7(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x80, NumberFormat.UInt8BE)
    }

    // Desativar todos → 0x00
    //% block="desativar todos os canais (0x00)"
    export function desativarTodos(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0x00, NumberFormat.UInt8BE)
    }

    // Ativar todos → 0xFF
    //% block="ativar todos os canais (0xFF)"
    export function ativarTodos(): void {
        pins.i2cWriteNumber(TCA_ADDR, 0xFF, NumberFormat.UInt8BE)
    }
}