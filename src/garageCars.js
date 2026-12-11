import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { scene } from './scene.js';
import { playerState } from './player.js';

const loader = new GLTFLoader();

let garageModels = [];

function clearGarageCars() {
    garageModels.forEach(model => {
        scene.remove(model);
        disposeModel(model);
    });

    garageModels = [];
}

function disposeModel(model) {
    model.traverse(object => {
        if (object.geometry) {
            object.geometry.dispose();
        }

        if (object.material) {
            if (Array.isArray(object.material)) {
                object.material.forEach(material => material.dispose());
            } else {
                object.material.dispose();
            }
        }
    });
}

function createTextSprite(text, color) {
    const canvas = document.createElement('canvas');

    canvas.width = 1024;
    canvas.height = 256;

    const ctx = canvas.getContext('2d');

    ctx.font = 'bold 80px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = color;
    ctx.shadowBlur = 20;
    ctx.fillStyle = color;

    ctx.fillText(text, 512, 128);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true
    });

    const sprite = new THREE.Sprite(material);

    sprite.scale.set(2.5, 0.63, 1);

    return sprite;
}

function loadGarageCar(car, position, role) {
    loader.load(
        car.model,
        gltf => {
            const model = gltf.scene;

            model.traverse(object => {
                if (object.isMesh) {
                    object.castShadow = true;
                    object.receiveShadow = true;
                }
            });

            let box = new THREE.Box3().setFromObject(model);

            const size = new THREE.Vector3();
            const center = new THREE.Vector3();

            box.getSize(size);
            box.getCenter(center);

            model.position.x -= center.x;
            model.position.z -= center.z;

            box.setFromObject(model);

            model.position.y -= box.min.y;

            box.setFromObject(model);
            box.getSize(size);

            const largest = Math.max(size.x, size.z);

            if (largest > 0) {
                const scale = 4.8 / largest;
                model.scale.setScalar(scale);
            }

            box.setFromObject(model);

            model.position.y -= box.min.y;
            model.position.x = position.x;
            model.position.z = position.z;
            
const isVaz = ['vaz2112', 'vaz2105', 'vaz2107'].some(
    prefix => car.id.startsWith(prefix)
);

model.rotation.y = Math.PI + (isVaz ? -Math.PI / 2 : 0);

console.log('CAR ORIENTATION:', car.id, model.rotation.y);


            scene.add(model);
            garageModels.push(model);

            const color = role === 'main'
                ? '#3cff5c'
                : '#ffad32';

            const label = createTextSprite(
                role === 'main'
                    ? 'ОСНОВНАЯ'
                    : 'ПЕРЕКУПСКАЯ',
                color
            );

            label.position.set(
                position.x,
                3.3,
                position.z
            );

            scene.add(label);
            garageModels.push(label);
        },
        undefined,
        error => {
            console.error('Ошибка загрузки:', car.model);
            console.error(error);
        }
    );
}

export function renderGarageCars() {
    clearGarageCars();

    const carsToRender = [];

    const main = playerState.playerCars.find(
        car => car.id === playerState.mainCarId
    );

    const resale = playerState.playerCars.find(
        car => car.id === playerState.resaleCarId
    );

    if (main) {
        carsToRender.push({
            car: main,
            role: 'main'
        });
    }

    if (resale) {
        carsToRender.push({
            car: resale,
            role: 'resale'
        });
    }

    playerState.playerCars.forEach(car => {
        if (
            car.id !== playerState.mainCarId &&
            car.id !== playerState.resaleCarId
        ) {
            carsToRender.push({
                car,
                role: 'other'
            });
        }
    });

    const positions = [
        { x: -5.2, z: 1.3 },
        { x: 5.2, z: 1.3 },
        { x: 0, z: 1.3 },
        { x: -5.2, z: -4.2 },
        { x: 0, z: -4.2 },
        { x: 5.2, z: -4.2 }
    ];

    carsToRender.forEach((entry, index) => {
        if (!positions[index]) {
            console.warn(
                'Для автомобиля нет свободного места в гараже:',
                entry.car.name
            );
            return;
        }

        loadGarageCar(
            entry.car,
            positions[index],
            entry.role
        );
    });
}
