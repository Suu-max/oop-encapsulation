'use strict';

(() => {
    // У Node.js підключаємо файл через require, а в браузері — через script.
    const { Vehicle, VehicleTypes, VehicleColors } = typeof require === 'function'
        ? require('./vehicle.js')
        : window.vehicleModule;

    // Виводимо результат у консоль та на сторінку, якщо відкрито index.html.
    function print(text) {
        console.log(text);
        if (typeof document !== 'undefined') {
            document.getElementById('result').textContent += text + '\n';
        }
    }

    function showVehicle(vehicle) {
        print(vehicle.GetType() + ' — ' + vehicle.GetBrand() + ' ' + vehicle.GetModel());
        print('Рік випуску: ' + vehicle.GetYear());
        print('Колір: ' + vehicle.GetColor());
        print('Пробіг: ' + vehicle.GetMileage() + ' км');
    }

    // 1. Створюємо два об'єкти за одним шаблоном.
    const car = new Vehicle(VehicleTypes.Car, 'Renault', 'Duster', 2024, VehicleColors.White, 12000);
    const bike = new Vehicle(VehicleTypes.Bicycle, 'Giant', 'Talon 3', 2023, VehicleColors.Blue, 450);

    showVehicle(car);
    print('');
    showVehicle(bike);

    // 2. Змінюємо дані автомобіля через публічні методи.
    car.SetColor(VehicleColors.Black);
    car.SetMileage(car.GetMileage() + 35);

    print('\nПісля фарбування та поїздки на 35 км');
    showVehicle(car);

    // 3. Перевіряємо, що сеттер відхиляє спробу зменшити пробіг.
    print('\nСпроба встановити пробіг 100 км');
    try {
        car.SetMileage(100);
    } catch (error) {
        print(error.message);
    }

    print('Пробіг автомобіля залишився ' + car.GetMileage() + ' км.');
    print('Пробіг велосипеда залишився ' + bike.GetMileage() + ' км.');
})();
