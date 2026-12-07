import * as THREE from 'three';
import { scene, floorMaterial, wallMaterial, darkMaterial, metalMaterial, whiteMaterial } from './scene.js';

function createBox(
    width,
    height,
    depth,
    material,
    x,
    y,
    z
) {
    const geometry = new THREE.BoxGeometry(
        width,
        height,
        depth
    );

    const mesh = new THREE.Mesh(
        geometry,
        material
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);

    return mesh;
}

const garageWidth = 20;
const garageDepth = 15;
const garageHeight = 6;

createBox(
    garageWidth,
    0.25,
    garageDepth,
    floorMaterial,
    0,
    -0.125,
    0
);

createBox(
    0.3,
    garageHeight,
    garageDepth,
    wallMaterial,
    -10,
    3,
    0
);

createBox(
    0.3,
    garageHeight,
    garageDepth,
    wallMaterial,
    10,
    3,
    0
);

createBox(
    garageWidth,
    garageHeight,
    0.3,
    wallMaterial,
    0,
    3,
    -7.5
);

createBox(
    garageWidth,
    0.2,
    garageDepth,
    darkMaterial,
    0,
    6,
    0
);

createBox(
    7,
    4.5,
    0.25,
    darkMaterial,
    0,
    2.25,
    -7.3
);

for (let i = 0; i < 9; i++) {
    createBox(
        6.6,
        0.035,
        0.03,
        metalMaterial,
        0,
        0.45 + i * 0.48,
        -7.15
    );
}

const windowMaterial = new THREE.MeshStandardMaterial({
    color: 0x7195a8,
    roughness: 0.15,
    transparent: true,
    opacity: 0.7
});

createBox(
    4,
    1.6,
    0.08,
    windowMaterial,
    -7,
    4.1,
    -7.32
);

function createLamp(x, z) {
    createBox(
        2.2,
        0.12,
        0.45,
        whiteMaterial,
        x,
        5.75,
        z
    );

    const light = new THREE.PointLight(
        0xffffff,
        10,
        9
    );

    light.position.set(x, 5.3, z);
    light.castShadow = false;

    scene.add(light);
}

createLamp(-6, 2);
createLamp(0, 2);
createLamp(6, 2);

createLamp(-6, -4);
createLamp(0, -4);
createLamp(6, -4);

function createParkingSpot(x, color) {
    const material = new THREE.MeshBasicMaterial({
        color: color
    });

    createBox(
        5.5,
        0.025,
        0.08,
        material,
        x - 2.75,
        0.02,
        3.8
    );

    createBox(
        5.5,
        0.025,
        0.08,
        material,
        x + 2.75,
        0.02,
        3.8
    );

    createBox(
        0.08,
        0.025,
        5,
        material,
        x - 2.75,
        0.02,
        1.3
    );

    createBox(
        0.08,
        0.025,
        5,
        material,
        x + 2.75,
        0.02,
        1.3
    );
}

createParkingSpot(-5.2, 0x3cff5c);
createParkingSpot(5.2, 0xffa726);

createBox(
    5,
    0.25,
    0.9,
    metalMaterial,
    4.8,
    1.5,
    -6.5
);

createBox(
    0.15,
    1.5,
    0.15,
    metalMaterial,
    2.7,
    0.75,
    -6.2
);

createBox(
    0.15,
    1.5,
    0.15,
    metalMaterial,
    6.9,
    0.75,
    -6.2
);

function createShelf(x, z) {
    for (let i = 0; i < 2; i++) {
        createBox(
            0.15,
            3.5,
            0.15,
            metalMaterial,
            x + i * 3,
            1.75,
            z
        );
    }

    for (let i = 0; i < 4; i++) {
        createBox(
            3.2,
            0.12,
            0.8,
            metalMaterial,
            x + 1.5,
            0.55 + i * 0.9,
            z
        );
    }
}

createShelf(-9, -5);

function createBarrel(x, z) {
    const geometry = new THREE.CylinderGeometry(
        0.45,
        0.45,
        1.1,
        24
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0x343434,
        metalness: 0.65,
        roughness: 0.4
    });

    const barrel = new THREE.Mesh(
        geometry,
        material
    );

    barrel.position.set(x, 0.55, z);
    barrel.castShadow = true;
    barrel.receiveShadow = true;

    scene.add(barrel);
}

createBarrel(-7.5, -6);
createBarrel(-6.3, -6);
createBarrel(-7, -4.8);
