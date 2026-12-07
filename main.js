import { renderGarageCars } from './src/garageCars.js';
import { marketCars } from './src/cars.js';
import './src/garage.js';
import { playerState, getMainCar, getResaleCar, selectMainCar, selectResaleCar, sellPlayerCar, buyPlayerCar } from './src/player.js';
import { scene, camera, renderer, controls } from './src/scene.js';

import './src/styles.js';


const ui =
    document.createElement('div');

ui.id = 'game-ui';

ui.style.position = 'fixed';
ui.style.inset = '0';
ui.style.zIndex = '100';

document.body.appendChild(ui);

function showNotice(text) {

    const old =
        document.querySelector(
            '.notice'
        );


    if (old) {
        old.remove();
    }


    const notice =
        document.createElement('div');


    notice.className =
        'notice';


    notice.textContent =
        text;


    document.body.appendChild(
        notice
    );


    setTimeout(
        () => {

            notice.remove();

        },
        2500
    );

}


let currentPage = 'garage';

function renderUI() {

    ui.innerHTML = '';

    const topbar =
        document.createElement('div');


    topbar.className =
        'topbar';


    topbar.innerHTML = `

            <div class="logo">
                CAR <span>TRADER</span>
            </div>

            <div class="nav">

                <button
                    class="nav-button ${currentPage === 'garage' ? 'active' : ''}"
                    data-page="garage"
                >
                    🏠 ГАРАЖ
                </button>

                <button
                    class="nav-button ${currentPage === 'market' ? 'active' : ''}"
                    data-page="market"
                >
                    🏪 РЫНОК
                </button>

                <button
                    class="nav-button ${currentPage === 'tuning' ? 'active' : ''}"
                    data-page="tuning"
                >
                    🔧 ТЮНИНГ
                </button>

                <button
                    class="nav-button ${currentPage === 'races' ? 'active' : ''}"
                    data-page="races"
                >
                    🏁 ГОНКИ
                </button>

            </div>

            <div class="money">
                ${playerState.money.toLocaleString('ru-RU')} ₽
            </div>

        `;


    ui.appendChild(topbar);


    if (
        currentPage === 'garage'
    ) {

        renderGarageUI();

    }

    document
        .querySelectorAll('.nav-button')
        .forEach(button => {

            button.addEventListener(
                'click',
                () => {

                    const page =
                        button.dataset.page;


                    openPage(page);

                }
            );

        });

    updateCarInfo();

}

function renderGarageUI() {

    const side =
        document.createElement('div');


    side.className =
        'side-panel';


    side.innerHTML = `

            <div class="side-title">
                ГАРАЖ
            </div>

            <div
                class="side-item active"
                data-garage-action="cars"
            >
                🚗 Машины
            </div>

            <div
                class="side-item"
                data-garage-action="inventory"
            >
                🧰 Инвентарь
            </div>

            <div
                class="side-item"
                data-garage-action="upgrades"
            >
                ⚙ Улучшения
            </div>

            <div
                class="side-item"
                data-garage-action="achievements"
            >
                🏆 Достижения
            </div>

            <div class="garage-info">

                <strong>Ваш гараж</strong>

                <br><br>

                Всего автомобилей:
                ${playerState.playerCars.length}

                <br><br>

                Основная:
                ${getMainCar()
            ? getMainCar().name
            : 'нет'
        }

                <br>

                Перекупская:
                ${getResaleCar()
            ? getResaleCar().name
            : 'нет'
        }

            </div>

        `;


    ui.appendChild(side);


    side
        .querySelectorAll(
            '[data-garage-action]'
        )
        .forEach(item => {

            item.addEventListener(
                'click',
                () => {

                    showNotice(
                        'Этот раздел добавим следующим этапом'
                    );

                }
            );

        });

    if (
        playerState.playerCars.length === 0
    ) {

        const empty =
            document.createElement('div');


        empty.className =
            'empty-garage';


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



    const bottom =
        document.createElement('div');


    bottom.className =
        'bottom-panel';


    const main =
        getMainCar();


    const resale =
        getResaleCar();


    if (main) {

        bottom.appendChild(
            createCarCard(
                main,
                'main'
            )
        );

    }


    if (resale) {

        bottom.appendChild(
            createCarCard(
                resale,
                'resale'
            )
        );

    }

    const otherCars =
        playerState.playerCars.filter(
            car =>
                car.id !== playerState.mainCarId &&
                car.id !== playerState.resaleCarId
        );


    otherCars.forEach(
        car => {

            bottom.appendChild(
                createCarCard(
                    car,
                    'other'
                )
            );

        }
    );


    ui.appendChild(bottom);

}


function createCarCard(
    car,
    role
) {

    const card =
        document.createElement('div');


    card.className =
        'car-card';


    if (
        role === 'main'
    ) {

        card.classList.add(
            'main'
        );

    }


    if (
        role === 'resale'
    ) {

        card.classList.add(
            'resale'
        );

    }


    let roleText = 'В ГАРАЖЕ';

    let roleClass = '';


    if (
        role === 'main'
    ) {

        roleText =
            '● ОСНОВНАЯ МАШИНА';

        roleClass =
            'main';

    }


    if (
        role === 'resale'
    ) {

        roleText =
            '● МАШИНА ДЛЯ ПЕРЕКУПСТВА';

        roleClass =
            'resale';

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

                <button
                    class="small-button"
                    data-action="main"
                >
                    Основная
                </button>

                <button
                    class="small-button"
                    data-action="resale"
                >
                    Перекуп
                </button>

                <button
                    class="small-button"
                    data-action="sell"
                >
                    Продать
                </button>

            </div>

        `;


    card
        .querySelector(
            '[data-action="main"]'
        )
        .addEventListener(
            'click',
            event => {

                event.stopPropagation();

                setMainCar(car.id);

            }
        );


    card
        .querySelector(
            '[data-action="resale"]'
        )
        .addEventListener(
            'click',
            event => {

                event.stopPropagation();

                setResaleCar(car.id);

            }
        );


    card
        .querySelector(
            '[data-action="sell"]'
        )
        .addEventListener(
            'click',
            event => {

                event.stopPropagation();

                sellCar(car.id);

            }
        );


    return card;

}

function updateCarInfo() {

    const panel = document.getElementById('car-info');
    const car = getMainCar();

    if (!panel) {
        return;
    }

    if (!car) {
        panel.hidden = true;
        return;
    }

    panel.hidden = false;

    document.getElementById('car-name').textContent =
        car.name;

    document.getElementById('car-year').textContent =
        car.year;

    document.getElementById('car-price').textContent =
        car.price.toLocaleString('ru-RU');

    const condition = Math.max(
        0,
        Math.min(100, Number(car.condition) || 0)
    );

    document.getElementById('condition-value').textContent =
        `${condition}%`;

    document.getElementById('condition-bar').style.width =
        `${condition}%`;

    document.getElementById('horsepower').textContent =
        car.horsepower;

    document.getElementById('max-speed').textContent =
        car.maxSpeed;

}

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

function openPage(page) {

    currentPage = page;


    if (
        page === 'garage'
    ) {

        renderUI();

        return;

    }


    if (
        page === 'market'
    ) {

        renderUI();

        openMarket();

        return;

    }


    if (
        page === 'tuning'
    ) {

        renderUI();

        openTuning();

        return;

    }


    if (
        page === 'races'
    ) {

        renderUI();

        openRaces();

        return;

    }

}

function openMarket() {

    const modal =
        document.createElement('div');


    modal.className =
        'modal';


    modal.innerHTML = `

            <div class="modal-window">

                <div class="modal-header">

                    <h2>
                        РЫНОК АВТОМОБИЛЕЙ
                    </h2>

                    <button
                        class="close-button"
                        data-close
                    >
                        ×
                    </button>

                </div>

                <div class="market-grid"></div>

            </div>

        `;


    document.body.appendChild(
        modal
    );


    const grid =
        modal.querySelector(
            '.market-grid'
        );


    marketCars.forEach(
        car => {

            const card =
                document.createElement(
                    'div'
                );


            card.className =
                'market-card';


            card.innerHTML = `

                    <div class="market-name">
                        ${car.name}
                    </div>

                    <div class="market-year">
                        ${car.year}
                    </div>

                    <div class="market-price">
                        ${car.price.toLocaleString('ru-RU')} ₽
                    </div>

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

                    <button
                        class="action-button"
                        data-buy
                    >
                        КУПИТЬ
                    </button>

                `;


            card
                .querySelector(
                    '[data-buy]'
                )
                .addEventListener(
                    'click',
                    () => {

                        buyCar(
                            car,
                            modal
                        );

                    }
                );


            grid.appendChild(
                card
            );

        }
    );


    modal
        .querySelector(
            '[data-close]'
        )
        .addEventListener(
            'click',
            () => {

                modal.remove();

                currentPage =
                    'garage';

                renderUI();

            }
        );

}
function buyCar(marketCar, marketModal) {
    const newCar = buyPlayerCar(marketCar);

    if (!newCar) {
        showNotice('Недостаточно денег');
        return;
    }

    marketModal.remove();

    renderGarageCars();

    currentPage = 'garage';

    renderUI();

    showNotice(`${newCar.name} добавлена в гараж`);
}

function openTuning() {

    const car =
        getMainCar();


    const modal =
        document.createElement(
            'div'
        );


    modal.className =
        'modal';


    modal.innerHTML = `

            <div class="modal-window">

                <div class="modal-header">

                    <h2>
                        🔧 ТЮНИНГ
                    </h2>

                    <button
                        class="close-button"
                        data-close
                    >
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

                            <button
                                class="action-button"
                                data-upgrade
                            >
                                УЛУЧШИТЬ ДВИГАТЕЛЬ · 10 000 ₽
                            </button>

                        `

            :

            `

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


    document.body.appendChild(
        modal
    );


    modal
        .querySelector(
            '[data-close]'
        )
        .addEventListener(
            'click',
            () => {

                modal.remove();

                currentPage =
                    'garage';

                renderUI();

            }
        );


    const upgrade =
        modal.querySelector(
            '[data-upgrade]'
        );


    if (upgrade) {

        upgrade.addEventListener(
            'click',
            () => {

                if (
                    playerState.money < 10000
                ) {

                    showNotice(
                        'Недостаточно денег'
                    );

                    return;

                }


                playerState.money -= 10000;


                car.horsepower += 10;

                car.maxSpeed += 5;


                modal.remove();

                renderUI();


                showNotice(
                    'Двигатель улучшен'
                );

            }
        );

    }

}

function openRaces() {

    const car =
        getMainCar();


    const modal =
        document.createElement(
            'div'
        );


    modal.className =
        'modal';


    modal.innerHTML = `

            <div class="modal-window">

                <div class="modal-header">

                    <h2>
                        🏁 ГОНОКИ
                    </h2>

                    <button
                        class="close-button"
                        data-close
                    >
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

                                <button
                                    class="choice-button"
                                    data-race="street"
                                >
                                    🏙 Уличная гонка
                                    <br>
                                    <small>
                                        Награда: 5 000 ₽
                                    </small>
                                </button>

                                <button
                                    class="choice-button"
                                    data-race="highway"
                                >
                                    🛣 Заезд по трассе
                                    <br>
                                    <small>
                                        Награда: 10 000 ₽
                                    </small>
                                </button>

                                <button
                                    class="choice-button"
                                    data-race="championship"
                                >
                                    🏆 Чемпионат
                                    <br>
                                    <small>
                                        Скоро
                                    </small>
                                </button>

                            </div>

                        `

            :

            `

                            <div class="choice-title">
                                Сначала нужна основная машина
                            </div>

                        `

        }

                </div>

            </div>

        `;


    document.body.appendChild(
        modal
    );


    modal
        .querySelector(
            '[data-close]'
        )
        .addEventListener(
            'click',
            () => {

                modal.remove();

                currentPage =
                    'garage';

                renderUI();

            }
        );


    modal
        .querySelectorAll(
            '[data-race]'
        )
        .forEach(
            button => {

                button.addEventListener(
                    'click',
                    () => {

                        const type =
                            button.dataset.race;


                        if (
                            type ===
                            'championship'
                        ) {

                            showNotice(
                                'Чемпионат добавим следующим этапом'
                            );

                            return;

                        }


                        const reward =
                            type === 'street'
                                ? 5000
                                : 10000;


                        playerState.money += reward;


                        modal.remove();

                        renderUI();


                        showNotice(
                            `Гонка завершена! +${reward.toLocaleString('ru-RU')} ₽`
                        );

                    }
                );

            }
        );

}


renderGarageCars();

renderUI();

window.addEventListener(
    'resize',
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;


        camera.updateProjectionMatrix();


        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);

function animate() {

    requestAnimationFrame(
        animate
    );


    controls.update();


    renderer.render(
        scene,
        camera
    );

}


animate();


