
export function createGarageActions({
    playerState,
    selectMainCar,
    selectResaleCar,
    sellPlayerCar,
    renderGarageCars,
    renderUI,
    showNotice
}) {
    function setMainCar(id) {
        const car = selectMainCar(id);

        if (!car) return;

        renderGarageCars();
        renderUI();

        showNotice(`${car.name} теперь основная машина`);
    }

    function setResaleCar(id) {
        const car = selectResaleCar(id);

        if (!car) return;

        renderGarageCars();
        renderUI();

        showNotice(`${car.name} назначена машиной для перепродажи`);
    }

    function sellCar(id) {
        const car = playerState.playerCars.find(
            item => item.id === id
        );

        if (!car) return;

        const confirmed = confirm(
            `Продать ${car.name} за ${Math.round(
                car.price * (car.condition / 100) * 1.15
            ).toLocaleString('ru-RU')} ₽?`
        );

        if (!confirmed) return;

        const result = sellPlayerCar(id);

        if (!result) return;

        renderGarageCars();
        renderUI();

        showNotice(
            `${result.car.name} продана за ${result.sellPrice.toLocaleString('ru-RU')} ₽`
        );
    }

    return {
        setMainCar,
        setResaleCar,
        sellCar
    };
}
