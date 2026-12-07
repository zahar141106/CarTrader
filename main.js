import { createCarCard } from './src/carCard.js';
import { showNotice } from './src/notifications.js';
import { renderGarageUI } from './src/garageUI.js';
import { renderGarageCars } from './src/garageCars.js';
import { createGarageActions } from './src/garageActions.js';
import { createMarket } from './src/market.js';
import { createRaces } from './src/races.js';   
import { updateCarInfo } from './src/carInfo.js';
import { marketCars } from './src/cars.js';
import { createTuning } from './src/tuning.js';
import './src/garage.js';
import { playerState, getMainCar, getResaleCar, selectMainCar, selectResaleCar, sellPlayerCar, buyPlayerCar } from './src/player.js';
import { scene, camera, renderer, controls } from './src/scene.js';

import './src/styles.js';


const ui = document.createElement('div');

ui.id = 'game-ui';

ui.style.position = 'fixed';
ui.style.inset = '0';
ui.style.zIndex = '100';

document.body.appendChild(ui);

let currentPage = 'garage';

function setCurrentPage(page) {
    currentPage = page;
}

function renderUI() {

    ui.innerHTML = '';

    const topbar = document.createElement('div');

    topbar.className = 'topbar';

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


    if (currentPage === 'garage') {

        renderGarageUI({ ui, playerState, getMainCar, getResaleCar, createCarCard, setMainCar, setResaleCar, sellCar, showNotice }); }

    document.querySelectorAll('.nav-button').forEach(button => {

            button.addEventListener('click', () => {

                    const page = button.dataset.page;

                    openPage(page);

                }
            );

        });

    updateCarInfo(getMainCar);

}
const { setMainCar, setResaleCar, sellCar } = createGarageActions({
    playerState,
    selectMainCar,
    selectResaleCar,
    sellPlayerCar,
    renderGarageCars,
    renderUI,
    showNotice
});

const { openMarket } = createMarket({
    marketCars,
    buyPlayerCar,
    showNotice,
    renderGarageCars,
    renderUI,
    setCurrentPage
});

const { openTuning } = createTuning({
    getMainCar,
    playerState,
    showNotice,
    renderUI,
    setCurrentPage
});

const { openRaces } = createRaces({
    getMainCar,
    playerState,
    showNotice,
    renderUI,
    setCurrentPage
});

function openPage(page) {

    currentPage = page;
    if (page === 'garage') {

        renderUI();

        return;

    }


   if (page === 'market') {
    
        renderUI();
    
        openMarket();
        
        return;
    }


    if (page === 'tuning') {

        renderUI();

        openTuning();

        return;

    }

    if (page === 'races') {

        renderUI();

        openRaces();

        return;

    }

}

renderGarageCars();

renderUI();

window.addEventListener('resize', () => {

        camera.aspect = window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);

    }
);

function animate() {

    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);

}

animate();