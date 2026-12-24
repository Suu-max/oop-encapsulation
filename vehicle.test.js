'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { Vehicle, VehicleTypes, VehicleColors } = require('./vehicle.js');

const args = [VehicleTypes.Car, 'Renault', 'Duster', 2024, VehicleColors.White];

test('Геттери повертають передані дані, початковий пробіг за замовчуванням дорівнює нулю', () => {
    const car = new Vehicle(...args);
    assert.deepEqual([
        car.GetType(), car.GetBrand(), car.GetModel(), car.GetYear(), car.GetColor()
    ], args);
    assert.equal(car.GetMileage(), 0);
});

test('Приватні поля та методи недоступні ззовні', () => {
    const car = new Vehicle(...args, 12000);
    assert.equal(car._mileage, undefined);
    assert.equal(car._SetYear, undefined);
    assert.equal(car.SetYear, undefined);
    // Однойменна публічна властивість не змінює приватну змінну.
    car._mileage = 1;
    assert.equal(car.GetMileage(), 12000);
});

test('Зміни одного об’єкта не впливають на інший', () => {
    const first = new Vehicle(...args, 12000);
    const second = new Vehicle(...args, 450);
    first.SetMileage(first.GetMileage() + 35);
    first.SetColor(VehicleColors.Black);
    assert.equal(first.GetMileage(), 12035);
    assert.equal(first.GetColor(), VehicleColors.Black);
    assert.equal(second.GetMileage(), 450);
    assert.equal(second.GetColor(), VehicleColors.White);
});

test('Сеттер відхиляє неправильний пробіг і зберігає попереднє значення', () => {
    const car = new Vehicle(...args, 100);
    for (const value of [-1, 99, NaN, Infinity, '200', null]) {
        assert.throws(() => car.SetMileage(value), /Пробіг/);
        assert.equal(car.GetMileage(), 100);
    }
});

test('Недопустимий колір не замінює попередній', () => {
    const car = new Vehicle(...args);
    assert.throws(() => car.SetColor('???'), /кольору/);
    assert.equal(car.GetColor(), VehicleColors.White);
});

test('Конструктор перевіряє кожен параметр', () => {
    const invalid = ['???', '  ', null, new Date().getFullYear() + 1, '???', -1];
    invalid.forEach((value, index) => {
        const values = [...args, 0];
        values[index] = value;
        assert.throws(() => new Vehicle(...values));
    });
});

test('Списки типів і кольорів захищені від змін', () => {
    assert.ok(Object.isFrozen(VehicleTypes));
    assert.ok(Object.isFrozen(VehicleColors));
});
