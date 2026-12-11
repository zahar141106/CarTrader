
const style = document.createElement('style');

style.textContent = `
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    overflow: hidden;
    font-family: Arial, sans-serif;
    background: #090909;
    color: white;
}

button {
    font-family: inherit;
}

#game-ui {
    position: fixed;
    inset: 0;
    pointer-events: none;
}

.topbar {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 72px;
    background: linear-gradient(180deg, rgba(0,0,0,.96), rgba(0,0,0,.72));
    border-bottom: 1px solid rgba(255,255,255,.1);
    display: flex;
    align-items: center;
    padding: 0 28px;
    pointer-events: auto;
}

.logo {
    font-size: 26px;
    font-weight: 900;
    font-style: italic;
    margin-right: 40px;
}

.logo span {
    color: #ff3b30;
}

.nav {
    display: flex;
    height: 100%;
}

.nav-button {
    border: 0;
    background: transparent;
    color: #999;
    padding: 0 22px;
    font-size: 14px;
    font-weight: 800;
    cursor: pointer;
    transition: .2s;
}

.nav-button:hover {
    color: white;
    background: rgba(255,255,255,.05);
}

.nav-button.active {
    color: white;
    border-bottom: 3px solid #ff3b30;
}

.money {
    margin-left: auto;
    font-size: 22px;
    font-weight: 900;
    color: #55e34b;
}

.side-panel {
    position: absolute;
    left: 20px;
    top: 92px;
    width: 215px;
    background: rgba(7,7,7,.92);
    border: 1px solid rgba(255,255,255,.1);
    border-radius: 8px;
    pointer-events: auto;
    overflow: hidden;
}

.side-title {
    padding: 17px;
    font-size: 19px;
    font-weight: 900;
    border-bottom: 1px solid rgba(255,255,255,.08);
}

.side-item {
    padding: 14px 17px;
    color: #999;
    cursor: pointer;
}

.side-item:hover {
    color: white;
    background: rgba(255,255,255,.04);
}

.side-item.active {
    color: white;
    border-left: 3px solid #ff3b30;
    background: rgba(255,59,48,.08);
}

.garage-info {
    margin: 12px;
    padding: 13px;
    color: #888;
    font-size: 12px;
    line-height: 1.5;
    background: rgba(255,255,255,.035);
    border-radius: 6px;
}

.garage-info strong {
    color: white;
}

.bottom-panel {
    position: absolute;
    left: 20px;
    right: 20px;
    bottom: 20px;
    display: flex;
    gap: 12px;
    pointer-events: auto;
}

.car-card {
    width: 255px;
    padding: 15px;
    background: rgba(7,7,7,.94);
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 8px;
    cursor: pointer;
    transition: .2s;
}

.car-card:hover {
    transform: translateY(-3px);
}

.car-card.main {
    border-color: #45df54;
}

.car-card.resale {
    border-color: #ffad32;
}

.role {
    font-size: 10px;
    font-weight: 900;
    margin-bottom: 7px;
}

.role.main {
    color: #45df54;
}

.role.resale {
    color: #ffad32;
}

.car-name {
    font-size: 18px;
    font-weight: 900;
}

.car-year {
    color: #777;
    margin-top: 4px;
}

.empty-garage {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    pointer-events: none;
}

.empty-garage-title {
    font-size: 30px;
    font-weight: 900;
    margin-bottom: 10px;
}

.empty-garage-text {
    color: #777;
    font-size: 15px;
}

.inventory-button {
    position: absolute;
    top: 100px;
    left: 28px;
    padding: 14px 22px;
    border: 1px solid rgba(255, 59, 48, .5);
    border-radius: 8px;
    background: rgba(15, 15, 15, .9);
    color: white;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 1px;
    cursor: pointer;
    pointer-events: auto;
    transition: .2s;
}

.inventory-button:hover {
    background: #ff3b30;
    border-color: #ff3b30;
}

.modal {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0,0,0,.75);
    z-index: 100;
    pointer-events: auto;
}

.modal.hidden {
    display: none;
}

.modal-window {
    width: min(900px, 92vw);
    max-height: 85vh;
    overflow-y: auto;
    background: #111;
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 10px;
    box-shadow: 0 25px 80px rgba(0,0,0,.6);
}

.modal-header {
    padding: 20px 24px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid rgba(255,255,255,.08);
}

.modal-header h2 {
    margin: 0;
    font-size: 25px;
}

.close-button {
    margin-left: auto;
    border: 0;
    background: transparent;
    color: #777;
    font-size: 27px;
    cursor: pointer;
}

.close-button:hover {
    color: white;
}

.market-grid {
    padding: 22px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 12px;
}

.market-card {
    background: #191919;
    border: 1px solid #292929;
    border-radius: 8px;
    padding: 17px;
}

.market-card:hover {
    border-color: #444;
}

.market-name {
    font-size: 19px;
    font-weight: 900;
}

.market-year {
    color: #777;
    margin: 4px 0 15px;
}

.market-price {
    font-size: 21px;
    font-weight: 900;
    color: #55e34b;
    margin-bottom: 12px;
}

.stats {
    color: #999;
    font-size: 12px;
    line-height: 1.7;
    margin-bottom: 15px;
}

.action-button {
    width: 100%;
    border: 0;
    border-radius: 5px;
    padding: 11px;
    background: #ff3b30;
    color: white;
    font-weight: 900;
    cursor: pointer;
}

.action-button:hover {
    background: #ff5148;
}

.action-button.green {
    background: #32b947;
}

.action-button.gray {
    background: #292929;
}

.choice-window {
    padding: 25px;
}

.choice-title {
    font-size: 21px;
    font-weight: 900;
    margin-bottom: 20px;
}

.choice-buttons {
    display: grid;
    gap: 10px;
}

.choice-button {
    padding: 17px;
    border: 1px solid #333;
    border-radius: 7px;
    background: #191919;
    color: white;
    text-align: left;
    cursor: pointer;
}

.choice-button:hover {
    background: #242424;
    border-color: #ff3b30;
}

.notice {
    position: fixed;
    left: 50%;
    top: 85px;
    transform: translateX(-50%);
    z-index: 300;
    padding: 13px 22px;
    border-radius: 6px;
    background: rgba(20,20,20,.96);
    border: 1px solid rgba(255,255,255,.12);
    box-shadow: 0 10px 40px rgba(0,0,0,.4);
    font-weight: 700;
    pointer-events: none;
    animation: noticeIn .2s ease;
}

@keyframes noticeIn {
    from {
        opacity: 0;
        transform: translate(-50%, -10px);
    }

    to {
        opacity: 1;
        transform: translate(-50%, 0);
    }
}

.garage-buttons {
    display: flex;
    gap: 8px;
    margin-top: 12px;
}

.small-button {
    flex: 1;
    border: 0;
    padding: 8px;
    border-radius: 5px;
    background: #292929;
    color: #ccc;
    cursor: pointer;
    font-size: 11px;
    font-weight: 800;
}

.small-button:hover {
    color: white;
    background: #383838;
}

.car-info-toggle {
    display: none;
}

@media (max-width: 768px) {
    .topbar {
        height: auto;
        min-height: 104px;
        padding: 10px 12px;
        flex-wrap: wrap;
        gap: 8px;
    }

    .logo {
        font-size: 20px;
        margin-right: 0;
    }

    .money {
        font-size: 17px;
    }

    .nav {
        order: 3;
        width: 100%;
        height: 38px;
        overflow-x: auto;
        scrollbar-width: none;
    }

    .nav::-webkit-scrollbar {
        display: none;
    }

    .nav-button {
        flex: 0 0 auto;
        padding: 0 13px;
        font-size: 11px;
    }

    .inventory-button {
        top: 116px;
        left: 12px;
        padding: 11px 14px;
        font-size: 11px;
        max-width: calc(100vw - 24px);
    }

    .empty-garage {
        width: calc(100% - 32px);
        top: 55%;
    }

    .empty-garage-title {
        font-size: 22px;
    }

    .empty-garage-text {
        font-size: 13px;
        line-height: 1.5;
    }

    .modal {
        padding: 10px;
    }

    .modal-window {
        width: 100%;
        max-height: 90dvh;
        border-radius: 8px;
    }

    .modal-header {
        padding: 15px;
    }

    .modal-header h2 {
        font-size: 19px;
    }

    .market-grid {
        grid-template-columns: minmax(0, 1fr);
        padding: 12px;
        gap: 10px;
    }

    .market-card {
        padding: 14px;
    }

    .car-card {
        width: 100%;
    }

    .garage-buttons {
        flex-wrap: wrap;
    }

    .small-button {
        min-height: 40px;
        font-size: 12px;
    }

    .choice-window {
        padding: 18px;
    }

    .choice-title {
        font-size: 18px;
    }

    .notice {
        top: 112px;
        width: calc(100% - 24px);
        text-align: center;
        padding: 11px 14px;
        font-size: 13px;
    }
}

@media (max-width: 380px) {
    .logo {
        font-size: 17px;
    }

    .money {
        font-size: 15px;
    }

    .nav-button {
        padding: 0 10px;
        font-size: 10px;
    }

    .inventory-button {
        font-size: 10px;
        padding: 10px 12px;
    }

    .garage-buttons {
        gap: 5px;
    }

    .small-button {
        font-size: 10px;
        padding: 7px 4px;
    }
}

@media (max-width: 768px) and (orientation: landscape) {
    .topbar {
        height: 58px;
        min-height: 58px;
        padding: 6px 14px;
        flex-wrap: nowrap;
        gap: 12px;
    }

    .logo {
        font-size: 18px;
        margin-right: 5px;
    }

    .nav {
        order: 0;
        width: auto;
        height: 100%;
        flex: 1;
        overflow-x: auto;
    }

    .nav-button {
        padding: 0 10px;
        font-size: 10px;
    }

    .money {
        font-size: 16px;
        white-space: nowrap;
    }

    .inventory-button {
        top: 70px;
        left: 14px;
        padding: 9px 12px;
        font-size: 10px;
    }

    .empty-garage {
        top: 55%;
        max-width: 80%;
    }

    .empty-garage-title {
        font-size: 20px;
    }

    .empty-garage-text {
        font-size: 12px;
    }

    .modal {
        padding: 6px;
    }

    .modal-window {
        width: 94vw;
        max-height: 88dvh;
    }

    .modal-header {
        padding: 10px 15px;
    }

    .modal-header h2 {
        font-size: 18px;
    }

    .market-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        padding: 10px;
        gap: 8px;
    }

    .market-card {
        padding: 10px;
    }

    .choice-window {
        padding: 14px;
    }

    .choice-title {
        font-size: 17px;
        margin-bottom: 12px;
    }

    .choice-button {
        padding: 11px;
    }

    .notice {
        top: 66px;
        font-size: 11px;
        padding: 9px 12px;
    }
}

@media (pointer: coarse) {
    .car-info {
        left: 12px;
        bottom: 12px;
        width: 280px;
        max-height: 75dvh;
        overflow-y: auto;
        padding: 14px;
        border-radius: 12px;
        transition: width .2s ease, padding .2s ease;
    }

    .car-info-toggle {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding: 10px 12px;
        border: 1px solid rgba(255,255,255,.12);
        border-radius: 8px;
        background: rgba(35,35,35,.95);
        color: white;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 1px;
        cursor: pointer;
    }

    .car-info.mobile-collapsed {
        width: auto;
        max-height: none;
        padding: 0;
        overflow: visible;
        background: transparent;
        border: none;
        backdrop-filter: none;
    }

    .car-info.mobile-collapsed h1,
    .car-info.mobile-collapsed .car-year,
    .car-info.mobile-collapsed .price-block,
    .car-info.mobile-collapsed .stat,
    .car-info.mobile-collapsed .car-details {
        display: none;
    }

    .car-info.mobile-collapsed .car-info-arrow {
        transform: rotate(180deg);
    }

    .car-info-arrow {
        transition: transform .2s ease;
    }

    .car-info h1 {
        font-size: 20px;
        margin-top: 12px;
    }

    .car-info .car-year {
        margin-bottom: 12px;
    }

    .car-info .price-block {
        margin-bottom: 12px;
        padding-bottom: 10px;
    }

    .car-info .car-details {
        margin-top: 12px;
        padding-top: 10px;
    }
}

.race-screen {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    background: #101114;
    color: #fff;
    font-family: Arial, sans-serif;
}

.race-header {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 76px;
    padding: 18px 5%;
    background: #17181d;
    border-bottom: 1px solid #303138;
}

.race-logo {
    font-size: 24px;
    font-weight: 900;
    font-style: italic;
}

.race-logo span {
    color: #ed3038;
}

.race-type {
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 3px;
}

.race-exit-button {
    padding: 12px 24px;
    border: 1px solid #ed3038;
    background: transparent;
    color: #fff;
    font-weight: 800;
    cursor: pointer;
    transition: .2s;
}

.race-exit-button:hover {
    background: #ed3038;
}

.race-track {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 30px;
    padding: 60px 5%;
    overflow: hidden;
    background:
        linear-gradient(90deg, transparent 49.8%, #ffffff12 50%, transparent 50.2%),
        repeating-linear-gradient(90deg, #24262b 0 100px, #202227 100px 200px);
}

.race-track-title {
    position: absolute;
    top: 8%;
    left: 50%;
    transform: translateX(-50%);
    font-size: clamp(30px, 6vw, 64px);
    font-weight: 900;
    letter-spacing: 8px;
    color: #ed3038;
    white-space: nowrap;
}

.race-light {
    position: absolute;
    top: 8%;
    right: 7%;
    display: flex;
    gap: 12px;
    padding: 12px;
    border-radius: 30px;
    background: #090a0c;
}

.race-light > div {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #292a2e;
}

.race-light-red.active {
    background: #ff3038;
    box-shadow: 0 0 20px #ff3038;
}

.race-light-yellow.active {
    background: #ffcc32;
    box-shadow: 0 0 20px #ffcc32;
}

.race-light-green.active {
    background: #35e879;
    box-shadow: 0 0 20px #35e879;
}

.race-lane {
    position: relative;
    height: 115px;
    border-bottom: 3px dashed #ffffff55;
}

.race-car {
    position: absolute;
    left: 12%;
    bottom: 8px;
    width: clamp(130px, 20vw, 230px);
    height: 65px;
}

.race-car-body {
    position: absolute;
    bottom: 12px;
    width: 100%;
    height: 35px;
    border-radius: 55% 25% 12% 12%;
    background: #d82c34;
    box-shadow: inset 0 -8px #00000030;
}

.race-opponent-car .race-car-body {
    background: #d7d7d7;
}

.race-car-body::before {
    content: '';
    position: absolute;
    top: -19px;
    left: 25%;
    width: 48%;
    height: 25px;
    border-radius: 70% 70% 0 0;
    background: inherit;
    border-bottom: 4px solid #151515;
}

.race-wheel {
    position: absolute;
    z-index: 2;
    bottom: 0;
    width: 25px;
    height: 25px;
    border: 6px solid #090909;
    border-radius: 50%;
    background: #777;
}

.race-wheel-left {
    left: 15%;
}

.race-wheel-right {
    right: 15%;
}

.race-car-label {
    position: absolute;
    top: -15px;
    left: 0;
    font-size: 11px;
    font-weight: 800;
    color: #fff;
}

.race-start-line,
.race-finish-line {
    position: absolute;
    top: 30%;
    bottom: 15%;
    width: 5px;
    background: #fff;
}

.race-start-line {
    left: 9%;
}

.race-finish-line {
    right: 8%;
    background: repeating-linear-gradient(180deg, #fff 0 10px, #111 10px 20px);
}

.race-bottom {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    gap: clamp(20px, 8vw, 120px);
    padding: 25px;
    background: #17181d;
    border-top: 1px solid #303138;
}

.race-stat {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.race-stat span {
    color: #999;
    font-size: 11px;
    letter-spacing: 2px;
}

.race-stat strong {
    font-size: 20px;
}

.race-result {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 25px;
    background: #101114;
    color: #fff;
    text-align: center;
}

.race-result-title {
    font-size: clamp(48px, 10vw, 100px);
    font-weight: 900;
    color: #ed3038;
}

.race-result-description {
    font-size: 20px;
}

@media (max-width: 700px) {
    .race-header {
        min-height: 64px;
        padding: 14px 16px;
    }

    .race-logo {
        font-size: 18px;
    }

    .race-type {
        display: none;
    }

    .race-track {
        padding: 30px 12px;
        gap: 25px;
    }

    .race-car {
        left: 10%;
        width: 150px;
    }

    .race-track-title {
        top: 10%;
        letter-spacing: 3px;
    }

    .race-light {
        top: 25%;
        right: 5%;
        gap: 7px;
    }

    .race-light > div {
        width: 15px;
        height: 15px;
    }

    .race-bottom {
        gap: 20px;
        padding: 18px 10px;
    }

    .race-stat span {
        font-size: 9px;
        letter-spacing: 1px;
    }

    .race-stat strong {
        font-size: 14px;
    }

    .race-exit-button {
        padding: 10px 14px;
        font-size: 11px;
    }

    .race-result-description {
        padding: 0 20px;
        font-size: 16px;
    }
}

@media (max-width: 380px) {
    .race-bottom {
        gap: 12px;
    }

    .race-stat strong {
        font-size: 12px;
    }

    .race-stat span {
        font-size: 8px;
    }
}

@media (max-width: 768px) and (orientation: landscape) {
    .race-header {
        min-height: 52px;
        padding: 8px 18px;
    }

    .race-track {
        gap: 12px;
        padding: 12px 5%;
    }

    .race-track-title {
        top: 3%;
        font-size: 28px;
    }

    .race-light {
        top: 5%;
        right: 5%;
        padding: 8px;
    }

    .race-lane {
        height: 85px;
    }

    .race-car {
        height: 55px;
        width: 145px;
    }

    .race-bottom {
        padding: 10px;
    }
}
`;

document.head.appendChild(style);
