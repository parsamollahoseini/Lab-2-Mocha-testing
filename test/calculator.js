const calculator = require('../app/calculator');
const { expect } = require('chai');

describe('Calculator Tests', function() {

    describe('Addition Tests', function() {
        it('PASS - add(5, 2) should return 7', function() {
            expect(calculator.add(5, 2)).to.equal(7);
        });

        it('FAIL - add(5, 2) should return 8', function() {
            expect(calculator.add(5, 2)).to.equal(8);
        });
    });

    describe('Subtraction Tests', function() {
        it('PASS - sub(5, 2) should return 3', function() {
            expect(calculator.sub(5, 2)).to.equal(3);
        });

        it('FAIL - sub(5, 2) should return 5', function() {
            expect(calculator.sub(5, 2)).to.equal(5);
        });
    });

    describe('Multiplication Tests', function() {
        it('PASS - mul(5, 2) should return 10', function() {
            expect(calculator.mul(5, 2)).to.equal(10);
        });

        it('FAIL - mul(5, 2) should return 12', function() {
            expect(calculator.mul(5, 2)).to.equal(12);
        });
    });

    describe('Division Tests', function() {
        it('PASS - div(10, 2) should return 5', function() {
            expect(calculator.div(10, 2)).to.equal(5);
        });

        it('FAIL - div(10, 2) should return 2', function() {
            expect(calculator.div(10, 2)).to.equal(2);
        });
    });

});
