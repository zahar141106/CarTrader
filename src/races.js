import { savePlayerState } from './storage.js';
import { marketCars } from './cars.js';
import { createRaceScene } from './raceScene.js';
import './raceStyles.js';

export function createRaces({
    getMainCar,
    playerState,
    showNotice,
    renderUI,
    setCurrentPage,
    pauseGarageRendering,
    resumeGarageRendering
}) {
    let raceScreen = null;
    let raceScene = null;
    let raceType = null;
    let animationId = null;
    let countdownTimers = [];
    let raceRunning = false;
    let raceFinished = false;
    let lastFrameTime = 0;
    let gasPressed = false;
    let turboUsed = false;
    let turboTime = 0;
    let gear = 1;
    let playerSpeed = 0;
    let opponentSpeed = 0;
    let playerProgress = 0;
    let opponentProgress = 0;
    let greenTime = 0;
    let playerStartTime = 0;
    let opponentStartDelay = 0;
    let opponentStarted = false;
    let playerCar = null;
    let opponentCar = null;
    let keys = new Set();
    let raceStarted = false;

    const gearRanges = [
        [0, 42],
        [30, 82],
        [65, 125],
        [105, 165],
        [145, 230]
    ];

    function getCarScore(car) {
        return car.horsepower * 0.65 +
            car.maxSpeed * 0.45 +
            car.condition * 0.15;
    }

    function getOpponent(car) {
        const baseId = car.id.split('_')[0];
        const candidates = marketCars.filter(item => item.id !== baseId);

        return candidates.sort((a, b) => {
            return Math.abs(getCarScore(a) - getCarScore(car)) -
                Math.abs(getCarScore(b) - getCarScore(car));
        })[0];
    }

    function clearTimers() {
        countdownTimers.forEach(timer => clearTimeout(timer));
        countdownTimers = [];
    }

    function stopRaceLoop() {
        raceRunning = false;

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    function disposeRaceScene() {
        if (!raceScene) return;

        raceScene.dispose();
        raceScene = null;
    }

    function removeControls() {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        window.removeEventListener('blur', handleBlur);
        window.removeEventListener('resize', handleRaceResize);

        keys.clear();
        gasPressed = false;
    }

    function cleanupRace() {
        stopRaceLoop();
        clearTimers();
        removeControls();
        disposeRaceScene();

        if (raceScreen) {
            raceScreen.remove();
            raceScreen = null;
        }
    }

    function closeRace() {
        cleanupRace();

        raceFinished = false;
        raceStarted = false;
        raceType = null;

        resumeGarageRendering();
        setCurrentPage('garage');
        renderUI();
    }

    function setRaceTitle(value) {
        const title = raceScreen?.querySelector('.race-track-title');

        if (title) {
            title.textContent = value;
        }
    }

    function updateLight(color) {
        if (!raceScreen) return;

        raceScreen.querySelectorAll('.race-light > div').forEach(light => {
            light.classList.remove('active');
        });

        const light = raceScreen.querySelector(`.race-light-${color}`);

        if (light) {
            light.classList.add('active');
        }

        const lightIndexes = {
            red: 0,
            yellow: 1,
            green: 2
        };

        raceScene?.setLights(lightIndexes[color]);
    }

    function showResult(won, falseStart = false) {
        if (raceFinished) return;

        raceFinished = true;
        raceStarted = false;

        stopRaceLoop();
        clearTimers();
        removeControls();
        disposeRaceScene();

        const reward = raceType === 'street' ? 5000 : 10000;

        if (won) {
            playerState.money += reward;
            savePlayerState(playerState);
        }

        const title = falseStart
            ? 'ФАЛЬСТАРТ!'
            : won
                ? 'ПОБЕДА!'
                : 'ПОРАЖЕНИЕ';

        const description = falseStart
            ? 'Ты нажал на газ раньше зелёного сигнала.'
            : won
                ? `Ты выиграл заезд и получил ${reward.toLocaleString('ru-RU')} ₽`
                : 'Соперник оказался быстрее. Попробуй ещё раз!';

        raceScreen.innerHTML = `
            <div class="race-result">
                <div class="race-result-title">${title}</div>
                <div class="race-result-description">${description}</div>
                <div class="race-result-stats">
                    <div>
                        <span>ТВОЯ СКОРОСТЬ</span>
                        <strong>${Math.round(playerSpeed)} км/ч</strong>
                    </div>
                    <div>
                        <span>СКОРОСТЬ СОПЕРНИКА</span>
                        <strong>${Math.round(opponentSpeed)} км/ч</strong>
                    </div>
                </div>
                <button class="race-exit-button">
                    ВЕРНУТЬСЯ В ГАРАЖ
                </button>
            </div>
        `;

        raceScreen.querySelector('.race-exit-button')
            .addEventListener('click', closeRace);
    }

    function handleBlur() {
        keys.clear();
        gasPressed = false;
    }

    function handleKeyDown(event) {
        const key = event.key.toLowerCase();

        if (
            key === 'w' ||
            key === 'arrowup' ||
            key === 'shift' ||
            key === ' '
        ) {
            event.preventDefault();
        }

        if (key === 'w' || key === 'arrowup') {
            if (!keys.has(key)) {
                pressGas();
            }
        }

        if (key === 'shift' && !keys.has(key)) {
            shiftGear();
        }

        if (key === ' ' && !keys.has(key)) {
            activateTurbo();
        }

        keys.add(key);
    }

    function handleKeyUp(event) {
        const key = event.key.toLowerCase();

        keys.delete(key);

        if (key === 'w' || key === 'arrowup') {
            releaseGas();
        }
    }

    function handleRaceResize() {
        raceScene?.resize();
    }

    function pressGas() {
        if (raceFinished || gasPressed) return;

        if (!raceStarted) {
            showResult(false, true);
            return;
        }

        gasPressed = true;
    }

    function releaseGas() {
        gasPressed = false;
    }

    function getRPM() {
        if (!raceStarted) return 1000;

        const range = gearRanges[gear - 1];
        const progress = Math.max(
            0,
            Math.min(1, (playerSpeed - range[0]) / (range[1] - range[0]))
        );

        return Math.round(1000 + progress * 6500);
    }

    function shiftGear() {
        if (!raceStarted || raceFinished || gear >= 5) return;

        const rpm = getRPM();

        gear++;

        const gearElement = raceScreen?.querySelector('.race-gear-value');

        if (gearElement) {
            gearElement.textContent = gear;
        }

        if (rpm >= 5800 && rpm <= 6900) {
            playerSpeed = Math.min(playerSpeed + 8, playerCar.maxSpeed);
            showRaceMessage('ИДЕАЛЬНОЕ ПЕРЕКЛЮЧЕНИЕ!');
        } else {
            playerSpeed = Math.max(0, playerSpeed - 4);
            showRaceMessage('НЕУДАЧНОЕ ПЕРЕКЛЮЧЕНИЕ');
        }

        updateHUD();
    }

    function activateTurbo() {
        if (!raceStarted || raceFinished || turboUsed) return;

        turboUsed = true;
        turboTime = 2.5;

        const turboButton = raceScreen?.querySelector('.race-turbo-button');

        if (turboButton) {
            turboButton.classList.add('used');
            turboButton.textContent = 'ТУРБО ИЗРАСХОДОВАНО';
        }
    }

    function showRaceMessage(message) {
        const element = raceScreen?.querySelector('.race-message');

        if (!element) return;

        element.textContent = message;
        element.classList.add('visible');

        clearTimeout(element.messageTimer);

        element.messageTimer = setTimeout(() => {
            element.classList.remove('visible');
        }, 900);
    }

    function getGearMultiplier() {
        const range = gearRanges[gear - 1];

        if (playerSpeed < range[0]) return 0.72;
        if (playerSpeed > range[1]) return 0.78;

        return 1.12;
    }

    function updateHUD() {
        if (!raceScreen) return;

        const speedElement = raceScreen.querySelector('.race-player-speed');
        const opponentSpeedElement = raceScreen.querySelector('.race-opponent-speed');
        const progressElement = raceScreen.querySelector('.race-progress-player');
        const opponentProgressElement = raceScreen.querySelector('.race-progress-opponent');
        const turboBar = raceScreen.querySelector('.race-turbo-fill');
        const rpm = getRPM();

        const rpmValue = raceScreen.querySelector('.race-rpm-value');
        const rpmNeedle = raceScreen.querySelector('.race-tachometer-needle');
        const shiftIndicator = raceScreen.querySelector('.race-shift-indicator');

        if (speedElement) {
            speedElement.textContent = `${Math.round(playerSpeed)} км/ч`;
        }

        if (opponentSpeedElement) {
            opponentSpeedElement.textContent = `${Math.round(opponentSpeed)} км/ч`;
        }

        if (progressElement) {
            progressElement.style.width = `${playerProgress * 100}%`;
        }

        if (opponentProgressElement) {
            opponentProgressElement.style.width = `${opponentProgress * 100}%`;
        }

        if (turboBar) {
            turboBar.style.width = `${turboUsed ? turboTime / 2.5 * 100 : 100}%`;
        }

        if (rpmValue) {
            rpmValue.textContent = rpm.toLocaleString('ru-RU');
        }

        if (rpmNeedle) {
            const angle = -130 + (rpm / 8000) * 260;
            rpmNeedle.style.transform = `rotate(${angle}deg)`;
        }

        if (shiftIndicator) {
            shiftIndicator.classList.toggle(
                'active',
                rpm >= 5800 && rpm <= 6900 && raceStarted
            );
        }
    }

    function updateRace(delta) {
        const conditionFactor = 0.7 + playerCar.condition / 330;
        const horsepowerFactor = playerCar.horsepower / 100;
        const gearFactor = getGearMultiplier();
        const turboFactor = turboTime > 0 ? 1.7 : 1;

        if (turboTime > 0) {
            turboTime = Math.max(0, turboTime - delta);
        }

        if (gasPressed) {
            const acceleration = (23 + horsepowerFactor * 13) *
                conditionFactor *
                gearFactor *
                turboFactor;

            playerSpeed += acceleration * delta;
        } else {
            playerSpeed -= (18 + playerSpeed * 0.12) * delta;
        }

        playerSpeed = Math.max(0, Math.min(playerSpeed, playerCar.maxSpeed));

        if (!opponentStarted && performance.now() - greenTime >= opponentStartDelay) {
            opponentStarted = true;
        }

        if (opponentStarted) {
            const opponentCondition = 0.7 + opponentCar.condition / 330;
            const opponentPower = opponentCar.horsepower / 100;

            opponentSpeed += (25 + opponentPower * 12) *
                opponentCondition *
                delta;

            opponentSpeed = Math.min(opponentSpeed, opponentCar.maxSpeed);

            opponentProgress += (opponentSpeed / opponentCar.maxSpeed) *
                0.00165 * delta * 60;
        }

        if (playerStartTime > 0) {
            playerProgress += (playerSpeed / playerCar.maxSpeed) *
                0.00165 * delta * 60;
        }

        playerProgress = Math.min(1, playerProgress);
        opponentProgress = Math.min(1, opponentProgress);

        raceScene?.update({
            playerProgress,
            opponentProgress
        });

        updateHUD();

        if (playerProgress >= 1) {
            showResult(true);
            return;
        }

        if (opponentProgress >= 1) {
            showResult(false);
        }
    }

    function raceLoop(timestamp) {
        if (!raceRunning || raceFinished) return;

        const delta = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
        lastFrameTime = timestamp;

        updateRace(delta);

        if (raceRunning && !raceFinished) {
            animationId = requestAnimationFrame(raceLoop);
        }
    }

    function startRaceLoop() {
        raceRunning = true;
        lastFrameTime = performance.now();
        animationId = requestAnimationFrame(raceLoop);
    }

    function startCountdown() {
        let count = 3;

        setRaceTitle('3');
        updateLight('red');

        const countdownStep = () => {
            if (raceFinished || !raceScreen) return;

            count--;

            if (count > 0) {
                setRaceTitle(String(count));
                countdownTimers.push(setTimeout(countdownStep, 1000));
                return;
            }

            setRaceTitle('READY');

            countdownTimers.push(setTimeout(() => {
                if (raceFinished || !raceScreen) return;

                updateLight('yellow');
                setRaceTitle('SET');
            }, 700));

            countdownTimers.push(setTimeout(() => {
                if (raceFinished || !raceScreen) return;

                updateLight('green');
                setRaceTitle('GO!');

                raceStarted = true;
                greenTime = performance.now();
                playerStartTime = greenTime;
                opponentStartDelay = 300 + Math.random() * 450;

                updateHUD();
                startRaceLoop();
            }, 1400));
        };

        countdownTimers.push(setTimeout(countdownStep, 1000));
    }

    function startActualRace() {
        raceStarted = false;
        raceFinished = false;
        gasPressed = false;
        turboUsed = false;
        turboTime = 0;
        gear = 1;
        playerSpeed = 0;
        opponentSpeed = 0;
        playerProgress = 0;
        opponentProgress = 0;
        playerStartTime = 0;
        opponentStarted = false;

        raceScreen.innerHTML = `
            <div class="race-header">
                <div class="race-logo">CAR <span>TRADER</span></div>
                <div class="race-type">
                    ${raceType === 'street' ? 'УЛИЧНАЯ ГОНКА' : 'ЗАЕЗД ПО ТРАССЕ'}
                </div>
                <button class="race-exit-button">ВЫХОД</button>
            </div>

            <div class="race-track">
                <div class="race-track-title">3</div>

                <div class="race-light">
                    <div class="race-light-red"></div>
                    <div class="race-light-yellow"></div>
                    <div class="race-light-green"></div>
                </div>
            </div>

            <div class="race-dashboard">
                <div class="race-speed-panel">
                    <div class="race-speed">
                        <span>ТВОЯ СКОРОСТЬ</span>
                        <strong class="race-player-speed">0 км/ч</strong>
                    </div>
                    <div class="race-speed">
                        <span>СОПЕРНИК</span>
                        <strong class="race-opponent-speed">0 км/ч</strong>
                    </div>
                    <div class="race-gear">
                        <span>ПЕРЕДАЧА</span>
                        <strong class="race-gear-value">1</strong>
                    </div>
                </div>

                <div class="race-tachometer">
                    <div class="race-tachometer-label">ENGINE RPM</div>
                    <div class="race-tachometer-gauge">
                        <div class="race-tachometer-scale"></div>
                        <div class="race-tachometer-needle"></div>
                        <div class="race-tachometer-center"></div>
                        <div class="race-shift-indicator">
                            <span></span>
                            SHIFT
                        </div>
                    </div>
                    <div class="race-rpm-value">1 000</div>
                    <div class="race-rpm-unit">RPM</div>
                </div>

                <div class="race-progress">
                    <div class="race-progress-row">
                        <span>ТЫ</span>
                        <div class="race-progress-track">
                            <div class="race-progress-player"></div>
                        </div>
                    </div>
                    <div class="race-progress-row">
                        <span>СОПЕРНИК</span>
                        <div class="race-progress-track">
                            <div class="race-progress-opponent"></div>
                        </div>
                    </div>
                </div>

                <div class="race-message"></div>

                <div class="race-controls">
                    <button class="race-control-button race-gas-button">ГАЗ</button>
                    <button class="race-control-button race-shift-button">ПЕРЕДАЧА ↑</button>
                    <button class="race-control-button race-turbo-button">ТУРБО</button>
                </div>

                <div class="race-turbo">
                    <span>ЗАПАС ТУРБО</span>
                    <div class="race-turbo-track">
                        <div class="race-turbo-fill"></div>
                    </div>
                </div>
            </div>
        `;

        const trackContainer = raceScreen.querySelector('.race-track');

        raceScene = createRaceScene({
            container: trackContainer,
            playerCar,
            opponentCar
        });

        const currentScene = raceScene;

        currentScene.carsReady.then(() => {
            if (
                raceFinished ||
                !raceScreen ||
                raceScene !== currentScene ||
                !raceScreen.contains(trackContainer)
            ) {
                return;
            }

            currentScene.resize();
            currentScene.render();
            startCountdown();
        }).catch(error => {
            console.error('Ошибка загрузки автомобилей для гонки:', error);
            showNotice('Не удалось загрузить модели автомобилей');
            setRaceTitle('ОШИБКА ЗАГРУЗКИ');
        });

        window.addEventListener('resize', handleRaceResize);

        raceScreen.querySelector('.race-exit-button')
            .addEventListener('click', closeRace);

        const gasButton = raceScreen.querySelector('.race-gas-button');

        gasButton.addEventListener('pointerdown', event => {
            event.preventDefault();
            pressGas();
        });

        ['pointerup', 'pointerleave', 'pointercancel'].forEach(type => {
            gasButton.addEventListener(type, releaseGas);
        });

        raceScreen.querySelector('.race-shift-button')
            .addEventListener('click', shiftGear);

        raceScreen.querySelector('.race-turbo-button')
            .addEventListener('click', activateTurbo);

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        window.addEventListener('blur', handleBlur);

        updateHUD();
    }

    function startRace(type) {
        playerCar = getMainCar();

        if (!playerCar) {
            showNotice('Сначала выбери основную машину');
            return;
        }

        opponentCar = getOpponent(playerCar);

        if (!opponentCar) {
            showNotice('Не удалось подобрать соперника');
            return;
        }

        raceType = type;
        raceFinished = false;

        pauseGarageRendering();

        raceScreen = document.createElement('div');
        raceScreen.className = 'race-screen';

        raceScreen.innerHTML = `
            <div class="race-header">
                <div class="race-logo">CAR <span>TRADER</span></div>
                <div class="race-type">ПОДГОТОВКА К ЗАЕЗДУ</div>
                <button class="race-exit-button">ВЫХОД</button>
            </div>

            <div class="race-intro">
                <div class="race-intro-title">ТВОЙ СОПЕРНИК</div>

                <div class="race-intro-cars">
                    <div class="race-intro-card">
                        <span>ТВОЙ АВТОМОБИЛЬ</span>
                        <h2>${playerCar.name}</h2>
                        <div>${playerCar.horsepower} л.с.</div>
                        <div>${playerCar.maxSpeed} км/ч</div>
                        <div>Состояние: ${playerCar.condition}%</div>
                    </div>

                    <div class="race-intro-vs">VS</div>

                    <div class="race-intro-card">
                        <span>СОПЕРНИК</span>
                        <h2>${opponentCar.name}</h2>
                        <div>${opponentCar.horsepower} л.с.</div>
                        <div>${opponentCar.maxSpeed} км/ч</div>
                        <div>Состояние: ${opponentCar.condition}%</div>
                    </div>
                </div>

                <div class="race-intro-hint">
                    W — газ · SHIFT — передача · SPACE — турбо
                </div>

                <button class="race-start-button">НАЧАТЬ ЗАЕЗД</button>
            </div>
        `;

        document.body.appendChild(raceScreen);

        raceScreen.querySelector('.race-exit-button')
            .addEventListener('click', closeRace);

        raceScreen.querySelector('.race-start-button')
            .addEventListener('click', startActualRace);
    }

    function openRaces() {
        const car = getMainCar();

        const modal = document.createElement('div');
        modal.className = 'modal';

        modal.innerHTML = `
            <div class="modal-window">
                <div class="modal-header">
                    <h2>🏁 ГОНОКИ</h2>
                    <button class="close-button" data-close>×</button>
                </div>

                <div class="choice-window">
                    ${car ? `
                        <div class="choice-title">${car.name}</div>
                        <div class="stats">
                            Мощность: ${car.horsepower} л.с.
                            <br>
                            Максимальная скорость: ${car.maxSpeed} км/ч
                            <br>
                            Состояние: ${car.condition}%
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
                    ` : `
                        <div class="choice-title">
                            Сначала нужна основная машина
                        </div>
                    `}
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

                modal.remove();
                startRace(type);
            });
        });
    }

    return {
        openRaces
    };
}