
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

function createMaterial(color, roughness = 0.8, metalness = 0) {
    return new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness
    });
}

function createBox(scene, width, height, depth, material, x, y, z) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        material
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    return mesh;
}

function createRoadMarking(scene, x, z, width, length, material) {
    const marking = new THREE.Mesh(
        new THREE.PlaneGeometry(width, length),
        material
    );

    marking.rotation.x = -Math.PI / 2;
    marking.position.set(x, 0.025, z);
    scene.add(marking);

    return marking;
}

function createLightPole(scene, x, z) {
    const poleMaterial = createMaterial(0x252a30, 0.65, 0.5);
    const lampMaterial = new THREE.MeshBasicMaterial({
        color: 0xffe6bd
    });

    createBox(scene, 0.16, 8, 0.16, poleMaterial, x, 4, z);

    const arm = createBox(
        scene,
        2.2,
        0.13,
        0.13,
        poleMaterial,
        x + (x > 0 ? -1 : 1),
        7.8,
        z
    );

    const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.18, 0.45),
        lampMaterial
    );

    lamp.position.set(
        x + (x > 0 ? -2 : 2),
        7.7,
        z
    );

    scene.add(lamp);

    const light = new THREE.PointLight(0xffd9a0, 85, 23, 2);
    light.position.set(lamp.position.x, 7.3, z);
    scene.add(light);

    return { arm, lamp, light };
}

function createFinishLine(scene, z) {
    const white = createMaterial(0xffffff, 0.8);
    const black = createMaterial(0x111111, 0.8);

    const squareSize = 0.65;
    const columns = 22;
    const rows = 2;

    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            const material = (row + column) % 2 === 0 ? white : black;

            createRoadMarking(
                scene,
                -7.15 + column * squareSize,
                z + row * squareSize,
                squareSize,
                squareSize,
                material
            );
        }
    }
}

function createTrack(scene) {
    const roadMaterial = createMaterial(0x25282c, 0.96);
    const groundMaterial = createMaterial(0x101316, 1);
    const lineMaterial = createMaterial(0xd8d8d8, 0.85);
    const barrierMaterial = createMaterial(0x353a40, 0.65, 0.3);
    const redMaterial = createMaterial(0xb72d32, 0.6, 0.2);

    const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(220, 220),
        groundMaterial
    );

    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.13;
    ground.receiveShadow = true;
    scene.add(ground);

    const road = new THREE.Mesh(
        new THREE.PlaneGeometry(16, 135),
        roadMaterial
    );

    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -20);
    road.receiveShadow = true;
    scene.add(road);

    createRoadMarking(scene, -7.7, -20, 0.15, 135, lineMaterial);
    createRoadMarking(scene, 7.7, -20, 0.15, 135, lineMaterial);

    for (let z = 42; z >= -82; z -= 8) {
        createRoadMarking(scene, 0, z, 0.12, 3.2, lineMaterial);
    }

    createRoadMarking(scene, 0, 24, 15.4, 0.18, redMaterial);

    createFinishLine(scene, -76);

    for (let z = 45; z >= -80; z -= 15) {
        createBox(
            scene,
            0.35,
            0.8,
            8,
            barrierMaterial,
            -9,
            0.4,
            z
        );

        createBox(
            scene,
            0.35,
            0.8,
            8,
            barrierMaterial,
            9,
            0.4,
            z
        );

        createBox(
            scene,
            0.38,
            0.14,
            8,
            redMaterial,
            -9,
            0.86,
            z
        );

        createBox(
            scene,
            0.38,
            0.14,
            8,
            redMaterial,
            9,
            0.86,
            z
        );
    }

    for (let z = 42; z >= -78; z -= 24) {
        createLightPole(scene, -12, z);
        createLightPole(scene, 12, z);
    }
}

function createStartingLights(scene) {
    const group = new THREE.Group();

    const poleMaterial = createMaterial(0x25282d, 0.5, 0.6);
    const housingMaterial = createMaterial(0x111316, 0.35, 0.4);

    createBox(
        group,
        0.25,
        4.5,
        0.25,
        poleMaterial,
        0,
        2.25,
        0
    );

    createBox(
        group,
        4.2,
        0.4,
        0.55,
        poleMaterial,
        0,
        4.5,
        0
    );

    const lights = [];

    [-1.25, 0, 1.25].forEach((x, index) => {
        const housing = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, 0.8, 0.7),
            housingMaterial
        );

        housing.position.set(x, 4.5, 0);
        group.add(housing);

        const color = [0xff2525, 0xffb52b, 0x32e86a][index];

        const lampMaterial = new THREE.MeshBasicMaterial({
            color: 0x282828
        });

        const lamp = new THREE.Mesh(
            new THREE.SphereGeometry(0.25, 16, 12),
            lampMaterial
        );

        lamp.position.set(x, 4.5, 0.39);
        group.add(lamp);

        lights.push({
            mesh: lamp,
            material: lampMaterial,
            color
        });
    });

    group.position.set(0, 0, 22);
    scene.add(group);

    return {
        setActive(index) {
            lights.forEach((light, i) => {
                light.material.color.setHex(
                    i === index ? light.color : 0x282828
                );
            });
        },
        dispose() {
            group.traverse(object => {
                if (object.geometry) object.geometry.dispose();
                if (object.material) {
                    if (Array.isArray(object.material)) {
                        object.material.forEach(material => material.dispose());
                    } else {
                        object.material.dispose();
                    }
                }
            });
        }
    };
}

function prepareCar(model, car, x, z) {
    model.traverse(object => {
        if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;
        }
    });

    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();

    box.getSize(size);
    box.getCenter(center);

    model.position.x -= center.x;
    model.position.z -= center.z;

    const centeredBox = new THREE.Box3().setFromObject(model);
    model.position.y -= centeredBox.min.y;

    centeredBox.setFromObject(model);
    centeredBox.getSize(size);

    const largest = Math.max(size.x, size.z);

    if (largest > 0) {
        model.scale.setScalar(4.8 / largest);
    }

    const isVaz = ['vaz2112', 'vaz2105', 'vaz2107'].some(
        prefix => car.id.startsWith(prefix)
    );

    model.rotation.y = Math.PI + (isVaz ? -Math.PI / 2 : 0);

    const finalBox = new THREE.Box3().setFromObject(model);
    model.position.y -= finalBox.min.y;

    model.position.x = x;
    model.position.z = z;

    return model;
}

function loadCar(car, x, z, scene) {
    return loader.loadAsync(car.model).then(gltf => {
        const model = prepareCar(gltf.scene, car, x, z);
        scene.add(model);
        return model;
    });
}

export function createRaceScene({
    container,
    playerCar,
    opponentCar
}) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080b10);
    scene.fog = new THREE.Fog(0x080b10, 55, 145);

    const camera = new THREE.PerspectiveCamera(
        43,
        window.innerWidth / window.innerHeight,
        0.1,
        250
    );

    camera.position.set(29, 11, 5);
    camera.lookAt(0, 1, -24);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false
    });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    renderer.domElement.className = 'race-canvas';
    container.appendChild(renderer.domElement);
    renderer.domElement.className = 'race-canvas';

    const ambient = new THREE.HemisphereLight(
        0x9caec9,
        0x17191e,
        1.5
    );

    scene.add(ambient);

    const moonLight = new THREE.DirectionalLight(0xa9c8ff, 2.2);
    moonLight.position.set(-12, 25, 15);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(1024, 1024);
    moonLight.shadow.camera.left = -25;
    moonLight.shadow.camera.right = 25;
    moonLight.shadow.camera.top = 25;
    moonLight.shadow.camera.bottom = -25;
    scene.add(moonLight);

    const redLight = new THREE.PointLight(0xff263c, 35, 28);
    redLight.position.set(-9, 3, 15);
    scene.add(redLight);

    const blueLight = new THREE.PointLight(0x397dff, 35, 28);
    blueLight.position.set(9, 3, 15);
    scene.add(blueLight);

    createTrack(scene);

    const startingLights = createStartingLights(scene);

    const playerPosition = { x: 3.8, z: 24 };
    const opponentPosition = { x: -3.8, z: 24 };

    let playerModel = null;
    let opponentModel = null;
    let disposed = false;

    const carsReady = Promise.all([
        loadCar(playerCar, playerPosition.x, playerPosition.z, scene),
        loadCar(opponentCar, opponentPosition.x, opponentPosition.z, scene)
    ]).then(([player, opponent]) => {
        playerModel = player;
        opponentModel = opponent;

        if (disposed) {
            dispose();
        }

        render();

        return true;
    });

    function render() {
        if (!disposed) {
            renderer.render(scene, camera);
        }
    }

    function setLights(index) {
        startingLights.setActive(index);
        render();
    }

    function update({
        playerProgress = 0,
        opponentProgress = 0
    } = {}) {
        if (disposed) return;

        if (playerModel) {
            playerModel.position.z = 24 - playerProgress * 100;
        }

        if (opponentModel) {
            opponentModel.position.z = 24 - opponentProgress * 100;
        }

        render();
    }

    function resize() {
        if (disposed) return;

        const width = container.clientWidth;
        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
        render();
    }

    function handleResize() {
        resize();
    }

    window.addEventListener('resize', handleResize);

    function disposeObject(object) {
        object.traverse(child => {
            if (child.geometry) {
                child.geometry.dispose();
            }

            if (child.material) {
                const materials = Array.isArray(child.material)
                    ? child.material
                    : [child.material];

                materials.forEach(material => {
                    Object.values(material).forEach(value => {
                        if (value && value.isTexture) {
                            value.dispose();
                        }
                    });

                    material.dispose();
                });
            }
        });
    }

    function dispose() {
        if (disposed) return;

        disposed = true;

        window.removeEventListener('resize', handleResize);

        scene.traverse(object => {
            if (object.isMesh) {
                object.geometry?.dispose();

                const materials = Array.isArray(object.material)
                    ? object.material
                    : object.material
                        ? [object.material]
                        : [];

                materials.forEach(material => {
                    Object.values(material).forEach(value => {
                        if (value && value.isTexture) {
                            value.dispose();
                        }
                    });

                    material.dispose();
                });
            }
        });

        if (playerModel) disposeObject(playerModel);
        if (opponentModel) disposeObject(opponentModel);

        startingLights.dispose();

        renderer.dispose();
        renderer.domElement.remove();
        renderer.domElement.className = 'race-canvas';
    }

    render();

    return {
        carsReady,
        update,
        setLights,
        resize,
        render,
        dispose
    };
}
