export function renderGarageUI({
    ui,
    playerState
}) {
    if (playerState.playerCars.length === 0) {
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

        return;
    }

    const inventoryButton = document.createElement('button');

    inventoryButton.className = 'inventory-button';
    inventoryButton.textContent = `МОИ АВТОМОБИЛИ · ${playerState.playerCars.length}`;

    inventoryButton.addEventListener('click', () => {
        document.dispatchEvent(
            new CustomEvent('open-garage-inventory')
        );
    });

    ui.appendChild(inventoryButton);
}