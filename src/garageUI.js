export function renderGarageUI({
    ui,
    playerState
}) {
    if (playerState.playerCars.length > 0) return;

    const empty = document.createElement('div');

    empty.className = 'empty-garage';

    empty.innerHTML = `
        <div class="empty-garage-title">
            У вас пока нет транспорта
        </div>

        <div class="empty-garage-text">
            Загляните на рынок и купите свой первый автомобиль
        </div>
    `;

    ui.appendChild(empty);
}