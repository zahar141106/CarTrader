
import { showNotice } from './src/notifications.js';
import { renderGarageUI } from './src/garageUI.js';
import { renderGarageCars } from './src/garageCars.js';
import { createGarageActions } from './src/garageActions.js';
import { createGarageInventory } from './src/garageInventory.js';
import { createMarket } from './src/market.js';
import { createRaces } from './src/races.js';
import { updateCarInfo } from './src/carInfo.js';
import { marketCars } from './src/cars.js';
import { createTuning } from './src/tuning.js';
import './src/garage.js';

const carInfoToggle = document.getElementById('car-info-toggle');
const carInfoPanel = document.getElementById('car-info');

carInfoToggle.addEventListener('click', () => {
    const isCollapsed = carInfoPanel.classList.toggle('mobile-collapsed');

    carInfoToggle.setAttribute('aria-expanded', String(!isCollapsed));
});

import {
    playerState,
    getMainCar,
    selectMainCar,
    selectResaleCar,
    sellPlayerCar,
    buyPlayerCar
} from './src/player.js';

import { scene, camera, renderer, controls } from './src/scene.js';
import './src/styles.js';

const ui = document.createElement('div');

ui.id = 'game-ui';

ui.style.position = 'fixed';
ui.style.inset = '0';
ui.style.zIndex = '100';

document.body.appendChild(ui);

let currentPage = 'garage';
let garageInventory;

let animationFrameId = null;
let isGarageRunning = false;

function animate() {
    if (!isGarageRunning) return;

    controls.update();
    renderer.render(scene, camera);

    animationFrameId = requestAnimationFrame(animate);
}

function pauseGarageRendering() {
    isGarageRunning = false;

    if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }

    controls.enabled = false;
}

function resumeGarageRendering() {
    if (isGarageRunning) return;

    controls.enabled = true;
    isGarageRunning = true;

    animate();
}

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

    const inventoryButton = document.createElement('button');

    inventoryButton.className = 'inventory-button';
    inventoryButton.textContent = `МОИ АВТОМОБИЛИ · ${playerState.playerCars.length}`;

    inventoryButton.addEventListener('click', () => {
        garageInventory.open();
    });

    ui.appendChild(inventoryButton);

    if (currentPage === 'garage') {
        renderGarageUI({
            ui,
            playerState
        });
    }

    ui.querySelectorAll('.nav-button').forEach(button => {
        button.addEventListener('click', () => {
            openPage(button.dataset.page);
        });
    });

    updateCarInfo(getMainCar);
    garageInventory?.refresh();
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

garageInventory = createGarageInventory({
    ui,
    playerState,
    setMainCar,
    setResaleCar,
    sellCar
});

document.addEventListener('open-garage-inventory', () => {
    garageInventory.open();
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
    setCurrentPage,
    pauseGarageRendering,
    resumeGarageRendering
});

function openPage(page) {
    currentPage = page;

    if (page !== 'garage') {
        garageInventory.close();
    }

    renderUI();

    if (page === 'market') {
        openMarket();
    }

    if (page === 'tuning') {
        openTuning();
    }

    if (page === 'races') {
        openRaces();
    }
}

renderGarageCars();
renderUI();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

resumeGarageRendering();
