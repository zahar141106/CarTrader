export function createCarCard(car, role, handlers) {
    const card = document.createElement('div');

    card.className = 'car-card';

    if (role === 'main') {
        card.classList.add('main');
    }

    if (role === 'resale') {
        card.classList.add('resale');
    }

    let roleText = 'В ГАРАЖЕ';
    let roleClass = '';

    if (role === 'main') {
        roleText = '● ОСНОВНАЯ МАШИНА';
        roleClass = 'main';
    }

    if (role === 'resale') {
        roleText = '● МАШИНА ДЛЯ ПЕРЕКУПСТВА';
        roleClass = 'resale';
    }

    card.innerHTML = `
        <div class="role ${roleClass}">
            ${roleText}
        </div>

        <div class="car-name">
            ${car.name}
        </div>

        <div class="car-year">
            ${car.year} · ${car.horsepower} л.с. · ${car.maxSpeed} км/ч
        </div>

        <div class="garage-buttons">
            <button class="small-button" data-action="main">
                Основная
            </button>

            <button class="small-button" data-action="resale">
                Перекуп
            </button>

            <button class="small-button" data-action="sell">
                Продать
            </button>
        </div>
    `;

    card.querySelector('[data-action="main"]').addEventListener('click', event => {
        event.stopPropagation();
        handlers.setMainCar(car.id);
    });

    card.querySelector('[data-action="resale"]').addEventListener('click', event => {
        event.stopPropagation();
        handlers.setResaleCar(car.id);
    });

    card.querySelector('[data-action="sell"]').addEventListener('click', event => {
        event.stopPropagation();
        handlers.sellCar(car.id);
    });

    return card;
}
