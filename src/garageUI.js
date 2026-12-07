
export function renderGarageUI({
    ui,
    playerState,
    getMainCar,
    getResaleCar,
    createCarCard,
    setMainCar,
    setResaleCar,
    sellCar,
    showNotice
}) {
    const side = document.createElement('div');

    side.className = 'side-panel';
    side.innerHTML = `
        <div class="side-title">
            ГАРАЖ
        </div>

        <div class="side-item active" data-garage-action="cars">
            🚗 Машины
        </div>

        <div class="side-item" data-garage-action="inventory">
            🧰 Инвентарь
        </div>

        <div class="side-item" data-garage-action="upgrades">
            ⚙ Улучшения
        </div>

        <div class="side-item" data-garage-action="achievements">
            🏆 Достижения
        </div>

        <div class="garage-info">
            <strong>Ваш гараж</strong>
            <br><br>
            Всего автомобилей:
            ${playerState.playerCars.length}
            <br><br>
            Основная: ${getMainCar() ? getMainCar().name : 'нет'}
            <br>
            Перекупская: ${getResaleCar() ? getResaleCar().name : 'нет'}
        </div>
    `;

    ui.appendChild(side);

    side.querySelectorAll('[data-garage-action]').forEach(item => {
        item.addEventListener('click', () => {
            showNotice('Этот раздел добавим следующим этапом');
        });
    });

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
    const resale = getResaleCar();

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
