
export function renderGarageUI({
    ui,
    playerState,
    getMainCar,
    createCarCard,
    setMainCar,
    setResaleCar,
    sellCar
}) {
    if (playerState.playerCars.length === 0) {
        const empty = document.createElement('div');

        empty.className = 'empty-garage';

        empty.innerHTML = `
            <div class="empty-garage-title">
                У вас пока нет транспорта
            </div>

            <div class="empty-garage-text">
                Загляните на рынок и купите свой первый автомобиль
            </div>
        `;

        ui.appendChild(empty);

        return;
    }

    const bottom = document.createElement('div');

    bottom.className = 'bottom-panel';

    const main = getMainCar();
    const resale = playerState.playerCars.find(
        car => car.id === playerState.resaleCarId
    );

    const handlers = {
        setMainCar,
        setResaleCar,
        sellCar
    };

    if (main) {
        bottom.appendChild(
            createCarCard(main, 'main', handlers)
        );
    }

    if (resale) {
        bottom.appendChild(
            createCarCard(resale, 'resale', handlers)
        );
    }

    const otherCars = playerState.playerCars.filter(
        car =>
            car.id !== playerState.mainCarId &&
            car.id !== playerState.resaleCarId
    );

    otherCars.forEach(car => {
        bottom.appendChild(
            createCarCard(car, 'other', handlers)
        );
    });

    ui.appendChild(bottom);
}
