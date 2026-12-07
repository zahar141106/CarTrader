
import { loadPlayerState, savePlayerState } from './storage.js';

const savedState = loadPlayerState();

export const playerState = {
    money: Number.isFinite(savedState?.money) ? savedState.money : 1000000,
    playerCars: savedState?.playerCars ?? [],
    mainCarId: savedState?.mainCarId ?? null,
    resaleCarId: savedState?.resaleCarId ?? null
};

if (!playerState.playerCars.some(car => car.id === playerState.mainCarId)) {
    playerState.mainCarId = null;
}

if (!playerState.playerCars.some(car => car.id === playerState.resaleCarId)) {
    playerState.resaleCarId = null;
}

export function getMainCar() {
    return playerState.playerCars.find(
        car => car.id === playerState.mainCarId
    );
}

export function getResaleCar() {
    return playerState.playerCars.find(
        car => car.id === playerState.resaleCarId
    );
}

export function selectMainCar(id) {
    const car = playerState.playerCars.find(
        item => item.id === id
    );

    if (!car) return null;

    playerState.mainCarId = id;

    if (playerState.resaleCarId === id) {
        playerState.resaleCarId = null;
    }

    savePlayerState(playerState);

    return car;
}

export function selectResaleCar(id) {
    const car = playerState.playerCars.find(
        item => item.id === id
    );

    if (!car) return null;

    playerState.resaleCarId = id;

    if (playerState.mainCarId === id) {
        playerState.mainCarId = null;
    }

    savePlayerState(playerState);

    return car;
}

export function sellPlayerCar(id) {
    const car = playerState.playerCars.find(
        item => item.id === id
    );

    if (!car) return null;

    const sellPrice = Math.round(
        car.price * (car.condition / 100) * 1.15
    );

    playerState.money += sellPrice;

    playerState.playerCars = playerState.playerCars.filter(
        item => item.id !== id
    );

    if (playerState.mainCarId === id) {
        playerState.mainCarId = null;
    }

    if (playerState.resaleCarId === id) {
        playerState.resaleCarId = null;
    }

    if (
        playerState.playerCars.length > 0 &&
        playerState.mainCarId === null
    ) {
        playerState.mainCarId = playerState.playerCars[0].id;
    }

    savePlayerState(playerState);

    return {
        car,
        sellPrice
    };
}

export function buyPlayerCar(marketCar) {
    if (playerState.money < marketCar.price) {
        return null;
    }

    playerState.money -= marketCar.price;

    const newCar = {
        id: marketCar.id + '_' + Date.now(),
        name: marketCar.name,
        year: marketCar.year,
        model: marketCar.model,
        price: marketCar.price,
        horsepower: marketCar.horsepower,
        maxSpeed: marketCar.maxSpeed,
        condition: marketCar.condition
    };

    playerState.playerCars.push(newCar);

    if (playerState.mainCarId === null) {
        playerState.mainCarId = newCar.id;
    } else if (
        playerState.resaleCarId === null &&
        playerState.playerCars.length >= 2
    ) {
        playerState.resaleCarId = newCar.id;
    }

    savePlayerState(playerState);

    return newCar;
}
