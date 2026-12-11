const style = document.createElement('style');

style.textContent = `
.race-screen {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: #080b10;
    color: #fff;
    font-family: Arial, sans-serif;
}

.race-header {
    position: relative;
    z-index: 5;
    flex: 0 0 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 0 28px;
    background: #111419;
    border-bottom: 1px solid #292e36;
}

.race-logo {
    font-size: 19px;
    font-weight: 900;
    letter-spacing: 2px;
    white-space: nowrap;
}

.race-logo span {
    color: #ed3038;
}

.race-type {
    color: #aeb5c0;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
    text-align: center;
}

.race-exit-button {
    padding: 10px 18px;
    border: 1px solid #454b55;
    border-radius: 5px;
    background: transparent;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
    transition: background .2s, border-color .2s;
}

.race-exit-button:hover {
    background: #292e36;
    border-color: #ed3038;
}

.race-intro {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 30px;
    padding: 30px 20px;
    overflow-y: auto;
    background:
        radial-gradient(ellipse at 50% 40%, #242b36 0%, #11151c 48%, #080b10 100%);
}

.race-intro-title {
    color: #ed3038;
    font-size: clamp(24px, 4vw, 42px);
    font-weight: 900;
    letter-spacing: 5px;
    text-align: center;
}

.race-intro-cars {
    width: min(850px, 100%);
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 24px;
}

.race-intro-card {
    min-width: 0;
    padding: 28px;
    border: 1px solid #343b46;
    border-radius: 10px;
    background: #171c24d9;
    box-shadow: 0 15px 50px #0005;
}

.race-intro-card > span {
    color: #929ba8;
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 2px;
}

.race-intro-card h2 {
    margin: 14px 0 20px;
    font-size: clamp(18px, 2.5vw, 25px);
}

.race-intro-card div {
    margin-top: 9px;
    color: #c3cad4;
    font-size: 13px;
}

.race-intro-vs {
    color: #ed3038;
    font-size: 28px;
    font-weight: 900;
    font-style: italic;
}

.race-intro-hint {
    color: #929ba8;
    font-size: 12px;
    text-align: center;
}

.race-start-button {
    min-width: 220px;
    padding: 16px 30px;
    border: 0;
    border-radius: 5px;
    background: #ed3038;
    color: #fff;
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 1px;
    cursor: pointer;
    transition: background .2s, transform .2s;
}

.race-start-button:hover {
    transform: translateY(-2px);
    background: #ff4149;
}

.race-track {
    position: relative;
    flex: 1 1 auto;
    min-height: 220px;
    overflow: hidden;
    background:
        radial-gradient(ellipse at 50% 65%, #202833 0%, #0c1118 65%, #080b10 100%);
}

.race-canvas {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
}

.race-track-title {
    position: absolute;
    z-index: 4;
    top: 12%;
    left: 50%;
    transform: translateX(-50%);
    color: #fff;
    font-size: clamp(38px, 7vw, 76px);
    font-weight: 900;
    letter-spacing: 5px;
    text-shadow: 0 0 30px #ffffff80;
    pointer-events: none;
}

.race-light {
    position: absolute;
    z-index: 4;
    top: 12px;
    right: 24px;
    display: flex;
    gap: 8px;
    padding: 9px;
    border: 1px solid #343943;
    border-radius: 30px;
    background: #101318dd;
}

.race-light > div {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: #292d33;
    box-shadow: inset 0 0 4px #000;
}

.race-light-red.active {
    background: #ff3038;
    box-shadow: 0 0 14px #ff3038;
}

.race-light-yellow.active {
    background: #ffc247;
    box-shadow: 0 0 14px #ffc247;
}

.race-light-green.active {
    background: #32e86a;
    box-shadow: 0 0 14px #32e86a;
}

.race-dashboard {
    position: relative;
    z-index: 5;
    flex: 0 0 auto;
    display: grid;
    grid-template-columns: 1.1fr 150px 1fr 1.3fr;
    grid-template-rows: auto auto;
    align-items: center;
    gap: 12px 22px;
    padding: 14px 28px;
    background: #14171c;
    border-top: 1px solid #343943;
}

.race-speed-panel {
    grid-column: 1;
    grid-row: 1 / 3;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
}

.race-speed,
.race-gear {
    display: flex;
    flex-direction: column;
    gap: 7px;
}

.race-speed span,
.race-gear span {
    color: #8d96a3;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1px;
}

.race-speed strong {
    font-size: 21px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
}

.race-gear strong {
    color: #ed3038;
    font-size: 27px;
    font-weight: 900;
}

.race-tachometer {
    grid-column: 2;
    grid-row: 1 / 3;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 0;
}

.race-tachometer-label {
    margin-bottom: 5px;
    color: #a4abb5;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 2px;
}

.race-tachometer-gauge {
    position: relative;
    width: 120px;
    height: 62px;
    overflow: hidden;
}

.race-tachometer-scale {
    position: absolute;
    inset: 0;
    border: 9px solid transparent;
    border-top: 9px solid #e34b43;
    border-left: 9px solid #e8a43c;
    border-right: 9px solid #e34b43;
    border-radius: 120px 120px 0 0;
}

.race-tachometer-needle {
    position: absolute;
    z-index: 2;
    left: 50%;
    bottom: 0;
    width: 3px;
    height: 48px;
    border-radius: 5px;
    background: #fff;
    transform: rotate(-130deg);
    transform-origin: center bottom;
    transition: transform .08s linear;
    box-shadow: 0 0 7px #ffffff80;
}

.race-tachometer-center {
    position: absolute;
    z-index: 3;
    bottom: -5px;
    left: calc(50% - 6px);
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ed3038;
}

.race-rpm-value {
    margin-top: 3px;
    font-size: 19px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
}

.race-rpm-unit {
    color: #858d98;
    font-size: 8px;
    letter-spacing: 2px;
}

.race-shift-indicator {
    position: absolute;
    z-index: 5;
    top: 4px;
    left: 50%;
    display: flex;
    align-items: center;
    gap: 5px;
    transform: translateX(-50%);
    color: #66706d;
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 1px;
    transition: color .15s, text-shadow .15s;
}

.race-shift-indicator span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #39413e;
    transition: background .15s, box-shadow .15s;
}

.race-shift-indicator.active {
    color: #62ff91;
    text-shadow: 0 0 10px #32e86a;
}

.race-shift-indicator.active span {
    background: #32e86a;
    box-shadow: 0 0 12px #32e86a;
}

.race-progress {
    grid-column: 3;
    grid-row: 1;
    display: flex;
    flex-direction: column;
    gap: 13px;
}

.race-progress-row {
    display: flex;
    align-items: center;
    gap: 10px;
}

.race-progress-row > span {
    width: 65px;
    flex: 0 0 65px;
    color: #a4abb5;
    font-size: 9px;
    font-weight: 900;
}

.race-progress-track {
    flex: 1;
    height: 7px;
    overflow: hidden;
    border-radius: 10px;
    background: #303640;
}

.race-progress-player,
.race-progress-opponent {
    width: 0;
    height: 100%;
    border-radius: inherit;
    transition: width .1s linear;
}

.race-progress-player {
    background: #ed3038;
}

.race-progress-opponent {
    background: #e8a43c;
}

.race-message {
    position: absolute;
    top: -43px;
    left: 50%;
    z-index: 10;
    transform: translate(-50%, 8px);
    padding: 9px 18px;
    border: 1px solid #ed3038;
    border-radius: 5px;
    background: #111419ee;
    color: #fff;
    font-size: 11px;
    font-weight: 900;
    letter-spacing: 1px;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity .2s, transform .2s;
}

.race-message.visible {
    transform: translate(-50%, 0);
    opacity: 1;
}

.race-controls {
    grid-column: 4;
    grid-row: 1;
    display: flex;
    align-items: center;
    gap: 8px;
}

.race-control-button {
    flex: 1;
    min-width: 0;
    min-height: 46px;
    padding: 10px 8px;
    border: 1px solid #414853;
    border-radius: 5px;
    background: #202630;
    color: #fff;
    font-size: 10px;
    font-weight: 900;
    letter-spacing: .5px;
    cursor: pointer;
    touch-action: none;
    transition: background .15s, border-color .15s;
}

.race-control-button:hover {
    border-color: #ed3038;
    background: #303844;
}

.race-gas-button {
    background: #ed3038;
    border-color: #ed3038;
}

.race-gas-button:hover {
    background: #ff4149;
}

.race-turbo-button {
    border-color: #c48b35;
    color: #ffc247;
}

.race-turbo-button.used {
    border-color: #414853;
    background: #202630;
    color: #737d8b;
    cursor: default;
}

.race-turbo {
    grid-column: 3 / 5;
    grid-row: 2;
    display: flex;
    align-items: center;
    gap: 12px;
}

.race-turbo > span {
    flex: 0 0 auto;
    color: #8d96a3;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1px;
}

.race-turbo-track {
    flex: 1;
    height: 6px;
    overflow: hidden;
    border-radius: 10px;
    background: #303640;
}

.race-turbo-fill {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    background: #e8a43c;
    transition: width .1s linear;
}

.race-result {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 25px;
    padding: 30px 20px;
    background:
        radial-gradient(ellipse at 50% 40%, #242b36 0%, #11151c 48%, #080b10 100%);
    text-align: center;
}

.race-result-title {
    color: #ed3038;
    font-size: clamp(38px, 7vw, 72px);
    font-weight: 900;
    letter-spacing: 4px;
}

.race-result-description {
    color: #c3cad4;
    font-size: 15px;
}

.race-result-stats {
    width: min(500px, 100%);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
}

.race-result-stats > div {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 20px;
    border: 1px solid #343b46;
    border-radius: 8px;
    background: #171c24d9;
}

.race-result-stats span {
    color: #929ba8;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 1px;
}

.race-result-stats strong {
    font-size: 22px;
}

@media (max-width: 1000px) {
    .race-dashboard {
        grid-template-columns: 1fr 140px 1fr;
        gap: 12px;
        padding: 12px;
    }

    .race-speed-panel {
        grid-column: 1;
    }

    .race-tachometer {
        grid-column: 2;
    }

    .race-progress {
        grid-column: 3;
    }

    .race-controls {
        grid-column: 1 / 3;
        grid-row: 2;
    }

    .race-turbo {
        grid-column: 3;
        grid-row: 2;
    }
}

@media (max-width: 650px) {
    .race-header {
        flex-basis: 50px;
        gap: 8px;
        padding: 0 12px;
    }

    .race-logo {
        font-size: 14px;
        letter-spacing: 1px;
    }

    .race-type {
        font-size: 8px;
        letter-spacing: 1px;
    }

    .race-exit-button {
        padding: 8px 10px;
        font-size: 9px;
    }

    .race-track {
        min-height: 180px;
    }

    .race-light {
        top: 10px;
        right: 10px;
        gap: 6px;
        padding: 7px;
    }

    .race-light > div {
        width: 10px;
        height: 10px;
    }

    .race-dashboard {
        grid-template-columns: 1fr 115px;
        gap: 10px;
        padding: 10px;
    }

    .race-speed-panel {
        grid-column: 1;
        grid-row: 1;
        gap: 10px;
    }

    .race-speed strong {
        font-size: 15px;
    }

    .race-speed span,
    .race-gear span {
        font-size: 8px;
    }

    .race-gear strong {
        font-size: 20px;
    }

    .race-tachometer {
        grid-column: 2;
        grid-row: 1;
    }

    .race-tachometer-gauge {
        width: 105px;
        height: 54px;
    }

    .race-tachometer-needle {
        height: 41px;
    }

    .race-rpm-value {
        font-size: 16px;
    }

    .race-progress {
        grid-column: 1 / -1;
        grid-row: 2;
    }

    .race-controls {
        grid-column: 1 / -1;
        grid-row: 3;
        display: flex;
    }

    .race-control-button {
        min-height: 44px;
        font-size: 9px;
    }

    .race-turbo {
        grid-column: 1 / -1;
        grid-row: 4;
    }

    .race-intro {
        gap: 20px;
        padding: 20px 12px;
    }

    .race-intro-cars {
        grid-template-columns: 1fr;
        gap: 12px;
    }

    .race-intro-card {
        padding: 18px;
    }

    .race-intro-vs {
        text-align: center;
        font-size: 20px;
    }

    .race-intro-card h2 {
        margin: 9px 0 12px;
    }

    .race-result-stats {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) and (orientation: landscape) {
    .race-header {
        flex-basis: 42px;
    }

    .race-track {
        min-height: 100px;
    }

    .race-dashboard {
        grid-template-columns: 1fr 115px 1fr 1.2fr;
        grid-template-rows: auto;
        gap: 8px;
        padding: 7px 12px;
    }

    .race-speed-panel {
        grid-column: 1;
        grid-row: 1;
    }

    .race-tachometer {
        grid-column: 2;
        grid-row: 1;
    }

    .race-progress {
        grid-column: 3;
        grid-row: 1;
    }

    .race-controls {
        grid-column: 4;
        grid-row: 1;
    }

    .race-turbo {
        display: none;
    }

    .race-speed strong {
        font-size: 14px;
    }

    .race-control-button {
        min-height: 38px;
        padding: 6px 4px;
    }

    .race-tachometer-gauge {
        width: 100px;
        height: 48px;
    }

    .race-tachometer-needle {
        height: 37px;
    }
}
`;

document.head.appendChild(style);