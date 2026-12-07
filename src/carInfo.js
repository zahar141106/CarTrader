
export function updateCarInfo(getMainCar) {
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

    document.getElementById('car-name').textContent = car.name;
    document.getElementById('car-year').textContent = car.year;
    document.getElementById('car-price').textContent = car.price.toLocaleString('ru-RU');

    const condition = Math.max(
        0,
        Math.min(100, Number(car.condition) || 0)
    );

    document.getElementById('condition-value').textContent = `${condition}%`;
    document.getElementById('condition-bar').style.width = `${condition}%`;
    document.getElementById('horsepower').textContent = car.horsepower;
    document.getElementById('max-speed').textContent = car.maxSpeed;
}
