
export function createMarket({
    marketCars,
    buyPlayerCar,
    showNotice,
    renderGarageCars,
    renderUI,
    setCurrentPage
}) {
    function buyCar(marketCar, marketModal) {
        const newCar = buyPlayerCar(marketCar);

        if (!newCar) {
            showNotice('Недостаточно денег');
            return;
        }

        marketModal.remove();

        renderGarageCars();

        setCurrentPage('garage');

        renderUI();

        showNotice(`${newCar.name} добавлена в гараж`);
    }

    function openMarket() {
        const modal = document.createElement('div');

        modal.className = 'modal';

        modal.innerHTML = `
            <div class="modal-window">
                <div class="modal-header">
                    <h2>РЫНОК АВТОМОБИЛЕЙ</h2>
                    <button class="close-button" data-close>×</button>
                </div>
                <div class="market-grid"></div>
            </div>
        `;

        document.body.appendChild(modal);

        const grid = modal.querySelector('.market-grid');

        marketCars.forEach(car => {
            const card = document.createElement('div');

            card.className = 'market-card';

            card.innerHTML = `
                <div class="market-name">${car.name}</div>
                <div class="market-year">${car.year}</div>
                <div class="market-price">${car.price.toLocaleString('ru-RU')} ₽</div>
                <div class="stats">
                    Мощность:
                    ${car.horsepower} л.с.
                    <br>
                    Максимальная скорость:
                    ${car.maxSpeed} км/ч
                    <br>
                    Состояние:
                    ${car.condition}%
                </div>
                <button class="action-button" data-buy>
                    КУПИТЬ
                </button>
            `;

            card.querySelector('[data-buy]').addEventListener('click', () => { buyCar(car, modal); 
                
            });

            grid.appendChild(card);
        });

        modal.querySelector('[data-close]').addEventListener('click', () => {
            modal.remove();

            setCurrentPage('garage');

            renderUI();
        });
    }

    return {
        openMarket
    };
}
