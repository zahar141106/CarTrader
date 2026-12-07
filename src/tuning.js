import { savePlayerState } from './storage.js';
export function createTuning({
    getMainCar,
    playerState,
    showNotice,
    renderUI,
    setCurrentPage
}) {
    function openTuning() {
        const car = getMainCar();

        const modal = document.createElement('div');

        modal.className = 'modal';

        modal.innerHTML = `
            <div class="modal-window">
                <div class="modal-header">
                    <h2>🔧 ТЮНИНГ</h2>
                    <button class="close-button" data-close>
                        ×
                    </button>
                </div>
                <div class="choice-window">
                    ${car
                        ? `
                            <div class="choice-title">
                                ${car.name}
                            </div>
                            <div class="stats">
                                Мощность:
                                ${car.horsepower} л.с.
                                <br>
                                Максимальная скорость:
                                ${car.maxSpeed} км/ч
                            </div>
                            <button class="action-button" data-upgrade>
                                УЛУЧШИТЬ ДВИГАТЕЛЬ · 10 000 ₽
                            </button>
                        `
                        : `
                            <div class="choice-title">
                                У вас нет основной машины
                            </div>
                            <div class="stats">
                                Купите автомобиль на рынке.
                            </div>
                        `
                    }
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector('[data-close]').addEventListener('click', () => {
            modal.remove();
            setCurrentPage('garage');
            renderUI();
        });

        const upgrade = modal.querySelector('[data-upgrade]');

        if (upgrade) {
            upgrade.addEventListener('click', () => {
                if (playerState.money < 10000) {
                    showNotice('Недостаточно денег');
                    return;
                }

                playerState.money -= 10000;
                car.horsepower += 10;
                car.maxSpeed += 5;

                savePlayerState(playerState);

                modal.remove();

                renderUI();

                showNotice('Двигатель улучшен');
            });
        }
    }

    return {
        openTuning
    };
}
