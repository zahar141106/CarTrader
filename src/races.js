import { savePlayerState } from './storage.js';
export function createRaces({
    getMainCar,
    playerState,
    showNotice,
    renderUI,
    setCurrentPage
}) {
    function openRaces() {
        const car = getMainCar();

        const modal = document.createElement('div');

        modal.className = 'modal';

        modal.innerHTML = `
            <div class="modal-window">
                <div class="modal-header">
                    <h2>🏁 ГОНОКИ</h2>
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
                            <div class="choice-buttons">
                                <button class="choice-button" data-race="street">
                                    🏙 Уличная гонка
                                    <br>
                                    <small>Награда: 5 000 ₽</small>
                                </button>
                                <button class="choice-button" data-race="highway">
                                    🛣 Заезд по трассе
                                    <br>
                                    <small>Награда: 10 000 ₽</small>
                                </button>
                                <button class="choice-button" data-race="championship">
                                    🏆 Чемпионат
                                    <br>
                                    <small>Скоро</small>
                                </button>
                            </div>
                        `
                        : `
                            <div class="choice-title">
                                Сначала нужна основная машина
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

        modal.querySelectorAll('[data-race]').forEach(button => {
            button.addEventListener('click', () => {
                const type = button.dataset.race;

                if (type === 'championship') {
                    showNotice('Чемпионат добавим следующим этапом');
                    return;
                }

                const reward = type === 'street' ? 5000 : 10000;

                playerState.money += reward;
                
                savePlayerState(playerState);

                modal.remove();

                renderUI();

                showNotice(`Гонка завершена! +${reward.toLocaleString('ru-RU')} ₽`);
            });
        });
    }

    return {
        openRaces
    };
}
