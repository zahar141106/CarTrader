
const style = document.createElement('style');

style.textContent = `
.race-intro {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 30px 20px;
    background:
        radial-gradient(ellipse at center, #292b31 0%, #101114 75%);
    text-align: center;
}

.race-intro-title {
    margin-bottom: 35px;
    color: #ed3038;
    font-size: clamp(24px, 4vw, 42px);
    font-weight: 900;
    letter-spacing: 5px;
}

.race-intro-cars {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(15px, 5vw, 70px);
    width: 100%;
    max-width: 900px;
}

.race-intro-card {
    flex: 1;
    max-width: 330px;
    padding: 28px;
    background: #1b1d22;
    border: 1px solid #3a3b42;
    border-radius: 12px;
    text-align: left;
}

.race-intro-card:first-child {
    border-top: 3px solid #ed3038;
}

.race-intro-card:last-child {
    border-top: 3px solid #b9b9b9;
}

.race-intro-card span {
    color: #999;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
}

.race-intro-card h2 {
    margin: 15px 0;
    font-size: clamp(17px, 2vw, 25px);
}

.race-intro-card div {
    padding: 7px 0;
    color: #bbb;
    border-bottom: 1px solid #ffffff12;
}

.race-intro-vs {
    color: #ed3038;
    font-size: 35px;
    font-weight: 900;
    font-style: italic;
}

.race-intro-hint {
    margin: 30px 0;
    color: #999;
    font-size: 13px;
}

.race-start-button {
    padding: 18px 55px;
    border: 0;
    border-radius: 6px;
    background: #ed3038;
    color: white;
    font-size: 15px;
    font-weight: 900;
    letter-spacing: 2px;
    cursor: pointer;
    transition: .2s;
}

.race-start-button:hover {
    background: #ff454d;
    transform: translateY(-2px);
}

.race-dashboard {
    position: relative;
    z-index: 3;
    display: grid;
    grid-template-columns: 1fr 1.2fr 1.4fr;
    align-items: center;
    gap: 25px;
    padding: 18px 5%;
    background: #17181d;
    border-top: 1px solid #303138;
}

.race-speed-panel {
    display: flex;
    gap: 25px;
    align-items: center;
}

.race-speed,
.race-gear {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.race-speed span,
.race-gear span,
.race-turbo span {
    color: #999;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 1px;
}

.race-speed strong {
    font-size: 22px;
}

.race-gear strong {
    color: #ed3038;
    font-size: 28px;
}

.race-progress {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.race-progress-row {
    display: flex;
    align-items: center;
    gap: 10px;
}

.race-progress-row > span {
    width: 75px;
    color: #aaa;
    font-size: 9px;
    font-weight: 800;
}

.race-progress-track {
    flex: 1;
    height: 8px;
    overflow: hidden;
    border-radius: 10px;
    background: #33353b;
}

.race-progress-player,
.race-progress-opponent {
    width: 0%;
    height: 100%;
    border-radius: inherit;
    transition: width .05s linear;
}

.race-progress-player {
    background: #ed3038;
}

.race-progress-opponent {
    background: #c5c5c5;
}

.race-controls {
    display: flex;
    gap: 8px;
}

.race-control-button {
    flex: 1;
    min-height: 48px;
    padding: 10px;
    border: 1px solid #444;
    border-radius: 6px;
    background: #292b31;
    color: white;
    font-size: 11px;
    font-weight: 900;
    cursor: pointer;
    touch-action: none;
    user-select: none;
}

.race-gas-button {
    background: #ed3038;
    border-color: #ed3038;
}

.race-gas-button:active {
    background: #ff6268;
}

.race-turbo-button {
    border-color: #d58c25;
    color: #ffc15d;
}

.race-turbo-button.used {
    opacity: .35;
    cursor: default;
}

.race-turbo {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 15px;
}

.race-turbo-track {
    flex: 1;
    height: 6px;
    overflow: hidden;
    border-radius: 10px;
    background: #393939;
}

.race-turbo-fill {
    width: 100%;
    height: 100%;
    background: #e6a438;
}

.race-message {
    position: absolute;
    left: 50%;
    top: -50px;
    transform: translateX(-50%);
    padding: 10px 20px;
    border-radius: 5px;
    background: #ed3038;
    color: white;
    font-size: 13px;
    font-weight: 900;
    opacity: 0;
    pointer-events: none;
    transition: opacity .15s;
}

.race-message.visible {
    opacity: 1;
}

.race-result-stats {
    display: flex;
    gap: 40px;
    justify-content: center;
    flex-wrap: wrap;
}

.race-result-stats div {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.race-result-stats span {
    color: #999;
    font-size: 10px;
    letter-spacing: 1px;
}

.race-result-stats strong {
    font-size: 21px;
}

@media (max-width: 850px) {
    .race-dashboard {
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        padding: 14px;
    }

    .race-speed-panel {
        gap: 15px;
    }

    .race-controls {
        grid-column: 1 / -1;
    }

    .race-turbo {
        grid-column: 1 / -1;
    }
}

@media (max-width: 600px) {
    .race-intro {
        padding: 20px 12px;
    }

    .race-intro-title {
        margin-bottom: 20px;
        font-size: 22px;
    }

    .race-intro-cars {
        gap: 8px;
    }

    .race-intro-card {
        padding: 13px;
        min-width: 0;
    }

    .race-intro-card h2 {
        font-size: 15px;
        overflow-wrap: anywhere;
    }

    .race-intro-card span {
        font-size: 8px;
        letter-spacing: 1px;
    }

    .race-intro-card div {
        font-size: 11px;
    }

    .race-intro-vs {
        font-size: 20px;
    }

    .race-intro-hint {
        margin: 20px 0;
        font-size: 10px;
    }

    .race-start-button {
        padding: 15px 30px;
        font-size: 12px;
    }

    .race-dashboard {
        grid-template-columns: 1fr;
        gap: 12px;
        padding: 12px;
    }

    .race-speed-panel {
        justify-content: space-around;
    }

    .race-speed strong {
        font-size: 17px;
    }

    .race-gear strong {
        font-size: 22px;
    }

    .race-progress {
        gap: 8px;
    }

    .race-controls {
        gap: 6px;
    }

    .race-control-button {
        min-height: 52px;
        padding: 8px 4px;
        font-size: 10px;
    }

    .race-turbo {
        grid-column: auto;
    }

    .race-result-stats {
        gap: 20px;
    }

    .race-result-stats strong {
        font-size: 17px;
    }
}

@media (max-width: 768px) and (orientation: landscape) {
    .race-dashboard {
        grid-template-columns: 1fr 1fr 1.4fr;
        gap: 10px;
        padding: 8px 14px;
    }

    .race-speed-panel {
        gap: 10px;
    }

    .race-speed strong {
        font-size: 15px;
    }

    .race-gear strong {
        font-size: 19px;
    }

    .race-controls {
        grid-column: auto;
    }

    .race-turbo {
        grid-column: 1 / -1;
    }

    .race-control-button {
        min-height: 38px;
        font-size: 9px;
    }

    .race-intro {
        padding: 10px;
    }

    .race-intro-title {
        margin-bottom: 10px;
        font-size: 19px;
    }

    .race-intro-card {
        padding: 12px;
    }

    .race-intro-hint {
        margin: 10px;
    }

    .race-start-button {
        padding: 10px 25px;
    }
}
`;

document.head.appendChild(style);
