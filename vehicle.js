'use strict';

const VehicleTypes = Object.freeze({
    Car: 'Автомобіль',
    Bicycle: 'Велосипед',
    Motorcycle: 'Мотоцикл',
    Bus: 'Автобус',
    Truck: 'Вантажівка'
});

const VehicleColors = Object.freeze({
    White: 'Білий',
    Black: 'Чорний',
    Gray: 'Сірий',
    Red: 'Червоний',
    Blue: 'Синій',
    Green: 'Зелений'
});

// Функція-конструктор створює окремий об'єкт для кожного транспортного засобу.
const Vehicle = function (type, brand, model, year, color, mileage = 0) {
    // Приватні дані доступні лише всередині конструктора та його методів.
    let _type;
    let _brand;
    let _model;
    let _year;
    let _color;
    let _mileage = 0;

    // Приватні методи викликаємо тільки під час створення об'єкта.
    const _SetType = (value) => {
        if (!Object.values(VehicleTypes).includes(value)) {
            throw new Error('Невідомий тип транспорту.');
        }
        _type = value;
    };

    const _SetBrand = (value) => {
        if (typeof value !== 'string' || value.trim() === '') {
            throw new Error('Вкажіть марку.');
        }
        _brand = value.trim();
    };

    const _SetModel = (value) => {
        if (typeof value !== 'string' || value.trim() === '') {
            throw new Error('Вкажіть модель.');
        }
        _model = value.trim();
    };

    const _SetYear = (value) => {
        const currentYear = new Date().getFullYear();
        if (!Number.isInteger(value) || value < 1 || value > currentYear) {
            throw new Error('Некоректний рік випуску.');
        }
        _year = value;
    };

    // Публічні геттери повертають значення.
    this.GetType = () => _type;
    this.GetBrand = () => _brand;
    this.GetModel = () => _model;
    this.GetYear = () => _year;
    this.GetColor = () => _color;
    this.GetMileage = () => _mileage;

    // Публічні сеттери перевіряють нові значення перед записом.
    this.SetColor = (value) => {
        if (!Object.values(VehicleColors).includes(value)) {
            throw new Error('Такого кольору немає у списку.');
        }
        _color = value;
    };

    this.SetMileage = (value) => {
        if (!Number.isFinite(value) || value < 0) {
            throw new Error('Пробіг має бути невід’ємним числом.');
        }
        if (value < _mileage) {
            throw new Error('Пробіг не можна зменшувати.');
        }
        _mileage = value;
    };

    // Під час створення об'єкта дані проходять ті самі перевірки.
    _SetType(type);
    _SetBrand(brand);
    _SetModel(model);
    _SetYear(year);
    this.SetColor(color);
    this.SetMileage(mileage);
};

// Підключення до Node.js. У браузері цей файл завантажується через index.html.
if (typeof module !== 'undefined') {
    module.exports = { Vehicle, VehicleTypes, VehicleColors };
}
if (typeof window !== 'undefined') {
    window.vehicleModule = { Vehicle, VehicleTypes, VehicleColors };
}
