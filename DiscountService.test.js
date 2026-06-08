const DiscountService = require('../src/DiscountService');

describe('DiscountService', () => {

    let service;

    beforeEach(() => {
        service = new DiscountService();
    });

    describe('Validação de Entradas', () => {

        test('deve lançar erro para valor negativo', () => {
            expect(() => {
                service.calculate(-10, 'VIP');
            }).toThrow('Valor da compra inválido');
        });

        test('deve lançar erro para null', () => {
            expect(() => {
                service.calculate(null, 'VIP');
            }).toThrow('Valor da compra inválido');
        });

        test('deve lançar erro para undefined', () => {
            expect(() => {
                service.calculate(undefined, 'VIP');
            }).toThrow('Valor da compra inválido');
        });

        test('deve lançar erro para NaN', () => {
            expect(() => {
                service.calculate(NaN, 'VIP');
            }).toThrow('Valor da compra inválido');
        });

        test('deve lançar erro para string', () => {
            expect(() => {
                service.calculate('100', 'VIP');
            }).toThrow('Valor da compra inválido');
        });
    });

    describe('Clientes não cadastrados', () => {

        test('deve retornar 0 para cliente desconhecido', () => {

            // Arrange
            const amount = 200;

            // Act
            const result = service.calculate(amount, 'OUTRO');

            // Assert
            expect(result).toBe(0);
        });
    });

    describe('Limite do Zero', () => {

        test('deve processar compra de R$ 0 sem erro', () => {
            expect(() => {
                service.calculate(0, 'REGULAR');
            }).not.toThrow();
        });
    });

    describe('Regras VIP e REGULAR', () => {

        test.each([
            ['VIP', 999.99, 99.999],
            ['VIP', 1000.00, 200.00],
            ['REGULAR', 499.99, 0],
            ['REGULAR', 500.00, 25.00]
        ])(
            'deve calcular corretamente para %s com valor %.2f',
            (customerType, amount, expected) => {
                const result = service.calculate(amount, customerType);
                expect(result).toBeCloseTo(expected, 3);
            }
        );
    });
});
