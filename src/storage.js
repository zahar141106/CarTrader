
const STORAGE_KEY = 'car-trader-save';

export function loadPlayerState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return null;

        const data = JSON.parse(saved);

        if (
            !data ||
            typeof data !== 'object' ||
            !Array.isArray(data.playerCars)
        ) {
            return null;
        }

        return data;
    } catch {
        return null;
    }
}

export function savePlayerState(playerState) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                money: playerState.money,
                playerCars: playerState.playerCars,
                mainCarId: playerState.mainCarId,
                resaleCarId: playerState.resaleCarId
            })
        );
    } catch (error) {
        console.error('Не удалось сохранить игру:', error);
    }
}
