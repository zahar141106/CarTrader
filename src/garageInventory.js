
export function createGarageInventory({
    ui,
    playerState,
    setMainCar,
    setResaleCar,
    sellCar
}) {
    let modal = null;

    function render() {
        if (!modal) return;

        const windowElement = modal.querySelector('.modal-window');

        windowElement.innerHTML = `
            <div class="modal-header">
                <h2>Мои автомобили</h2>
                <button class="close-button" data-close>×</button>
            </div>

            <div class="market-grid inventory-grid">
                ${playerState.playerCars.map(car => {
                    const isMain = car.id === playerState.mainCarId;
                    const isResale = car.id === playerState.resaleCarId;

                    const role = isMain
                        ? 'main'
                        : isResale
                            ? 'resale'
                            : 'other';

                    const roleText = isMain
                        ? '● ОСНОВНАЯ МАШИНА'
                        : isResale
                            ? '● МАШИНА ДЛЯ ПЕРЕПРОДАЖИ'
                            : 'В ГАРАЖЕ';

                    return `
                        <div class="car-card ${role}">
                            <div class="role ${role}">
                                ${roleText}
                            </div>

                            <div class="car-name">
                                ${car.name}
                            </div>

                            <div class="car-year">
                                ${car.year} · ${car.horsepower} л.с. · ${car.maxSpeed} км/ч
                            </div>

                            <div class="car-year">
                                Состояние: ${car.condition}%
                            </div>

                            <div class="car-year">
                                Цена: ${car.price.toLocaleString('ru-RU')} ₽
                            </div>

                            <div class="garage-buttons">
                                <button class="small-button" data-action="main" data-id="${car.id}">
                                    Основная
                                </button>

                                <button class="small-button" data-action="resale" data-id="${car.id}">
                                    Перекуп
                                </button>

                                <button class="small-button" data-action="sell" data-id="${car.id}">
                                    Продать
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        windowElement.querySelector('[data-close]').addEventListener('click', close);

        windowElement.querySelectorAll('[data-action]').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.dataset.id;
                const action = button.dataset.action;

                if (action === 'main') {
                    setMainCar(id);
                }

                if (action === 'resale') {
                    setResaleCar(id);
                }

                if (action === 'sell') {
                    sellCar(id);
                }
            });
        });
    }

    function open() {
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal';

            modal.innerHTML = `
                <div class="modal-window"></div>
            `;

            modal.addEventListener('click', event => {
                if (event.target === modal) {
                    close();
                }
            });

            document.body.appendChild(modal);
        }

        render();
        modal.classList.remove('hidden');
    }

    function close() {
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    function refresh() {
        if (modal && !modal.classList.contains('hidden')) {
            render();
        }
    }

    return {
        open,
        close,
        refresh
    };
}
