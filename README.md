# TCA9548A MakeCode Extension

Extensão para MakeCode que adiciona blocos para controlar o multiplexador I2C TCA9548A (8 canais).

## Como usar
1. No editor MakeCode, clique em **Avançado > Extensões**.
2. Cole o link do repositório GitHub ou importe este diretório compactado.
3. Na categoria **TCA9548A**, use os blocos:
   - Ativar canal X (0–7)
   - Desativar todos os canais
   - Ativar todos os canais

## Exemplo de programa
```typescript
basic.forever(function () {
    TCA9548A.ativarCanal0()
    basic.pause(500)
    TCA9548A.ativarCanal1()
    basic.pause(500)
    TCA9548A.desativarTodos()
    basic.pause(500)
})
```