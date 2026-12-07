    import * as THREE from 'three';
    import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
    import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

    let money = 100000;

    let playerCars = [];

    let mainCarId = null;

    let resaleCarId = null;

    const marketCars = [

        {
            id: 'audi80',
            name: 'Audi 80 B3',
            year: 1987,
            model: './models/audi80.glb',
            price: 62000,
            horsepower: 90,
            maxSpeed: 165,
            condition: 72
        },

        {
            id: 'audi100',
            name: 'Audi 100 C4',
            year: 1992,
            model: './models/audi100c4.glb',
            price: 145000,
            horsepower: 115,
            maxSpeed: 195,
            condition: 74
        },

        {
            id: 'a8',
            name: 'Audi A8',
            year: 1998,
            model: './models/auid-a8.glb',
            price: 180000,
            horsepower: 193,
            maxSpeed: 225,
            condition: 78
        },

        {
            id: 'vaz2112',
            name: 'ВАЗ 2112',
            year: 2004,
            model: './models/vaz2112.glb',
            price: 85000,
            horsepower: 89,
            maxSpeed: 185,
            condition: 61
        },

        {
            id: 'priora',
            name: 'ВАЗ Приора',
            year: 2010,
            model: './models/vaz-priora.glb',
            price: 125000,
            horsepower: 98,
            maxSpeed: 183,
            condition: 68
        },

        {
            id: 'vaz2105',
            name: 'ВАЗ 2105',
            year: 1989,
            model: './models/vaz2105.glb',
            price: 45000,
            horsepower: 64,
            maxSpeed: 145,
            condition: 52
        },

        {
            id: 'vaz2107',
            name: 'ВАЗ 2107',
            year: 1998,
            model: './models/vaz2107.glb',
            price: 70000,
            horsepower: 72,
            maxSpeed: 155,
            condition: 59
        }

    ];

    const scene = new THREE.Scene();

    scene.background =
        new THREE.Color(0x090909);


    const camera =
        new THREE.PerspectiveCamera(
            50,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );


    camera.position.set(
        13,
        6,
        13
    );


    const renderer =
        new THREE.WebGLRenderer({
            antialias: true
        });


    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
    renderer.domElement.style.position = 'fixed';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.zIndex = '1';

    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio,
            1.5
        )
    );


    renderer.shadowMap.enabled = true;

renderer.shadowMap.type =
    THREE.PCFShadowMap;

    renderer.outputColorSpace =
        THREE.SRGBColorSpace;

    renderer.toneMapping =
        THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure =
        1.1;


    document.body.appendChild(
        renderer.domElement
    );

    const controls =
        new OrbitControls(
            camera,
            renderer.domElement
        );


    controls.enableDamping = true;

    controls.dampingFactor = 0.07;

    controls.minDistance = 7;

    controls.maxDistance = 35;

    controls.maxPolarAngle =
        Math.PI / 2.05;

    controls.minPolarAngle =
        0.35;

    controls.target.set(
        0,
        1.2,
        0
    );

    const ambient =
        new THREE.HemisphereLight(
            0xffffff,
            0x222222,
            1.5
        );

    scene.add(ambient);


    const mainLight =
        new THREE.DirectionalLight(
            0xffffff,
            2.5
        );


    mainLight.position.set(
        5,
        10,
        5
    );

    mainLight.castShadow = true;

    mainLight.shadow.mapSize.width =
    512;

mainLight.shadow.mapSize.height =
    512;

    scene.add(mainLight);

    const floorMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x363636,
            roughness: 0.9
        });


    const wallMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x49342c,
            roughness: 0.95
        });


    const darkMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x151515,
            roughness: 0.75
        });


    const metalMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x555555,
            roughness: 0.45,
            metalness: 0.65
        });


    const whiteMaterial =
        new THREE.MeshStandardMaterial({
            color: 0xd0d0d0,
            roughness: 0.5
        });

    function createBox(
        width,
        height,
        depth,
        material,
        x,
        y,
        z
    ) {

        const geometry =
            new THREE.BoxGeometry(
                width,
                height,
                depth
            );


        const mesh =
            new THREE.Mesh(
                geometry,
                material
            );


        mesh.position.set(
            x,
            y,
            z
        );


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


    for (
        let i = 0;
        i < 9;
        i++
    ) {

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

    const windowMaterial =
        new THREE.MeshStandardMaterial({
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


        const light =
            new THREE.PointLight(
                0xffffff,
                10,
                9
            );


        light.position.set(
            x,
            5.3,
            z
        );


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

        const material =
            new THREE.MeshBasicMaterial({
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


    createParkingSpot(
        -5.2,
        0x3cff5c
    );


    createParkingSpot(
        5.2,
        0xffa726
    );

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

        for (
            let i = 0;
            i < 2;
            i++
        ) {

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


        for (
            let i = 0;
            i < 4;
            i++
        ) {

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


    createShelf(
        -9,
        -5
    );

    function createBarrel(x, z) {

        const geometry =
            new THREE.CylinderGeometry(
                0.45,
                0.45,
                1.1,
                24
            );


        const material =
            new THREE.MeshStandardMaterial({
                color: 0x343434,
                metalness: 0.65,
                roughness: 0.4
            });


        const barrel =
            new THREE.Mesh(
                geometry,
                material
            );


        barrel.position.set(
            x,
            0.55,
            z
        );


        barrel.castShadow = true;

        barrel.receiveShadow = true;

        scene.add(barrel);

    }


    createBarrel(-7.5, -6);
    createBarrel(-6.3, -6);
    createBarrel(-7, -4.8);

    const loader =
        new GLTFLoader();


    let garageModels = [];

    function clearGarageCars() {

        garageModels.forEach(
            model => {

                scene.remove(model);

                disposeModel(model);

            }
        );


        garageModels = [];

    }

    function disposeModel(model) {

        model.traverse(
            object => {

                if (object.geometry) {

                    object.geometry.dispose();

                }


                if (object.material) {

                    if (
                        Array.isArray(
                            object.material
                        )
                    ) {

                        object.material.forEach(
                            material =>
                                material.dispose()
                        );

                    } else {

                        object.material.dispose();

                    }

                }

            }
        );

    }

    function createTextSprite(
        text,
        color
    ) {

        const canvas =
            document.createElement(
                'canvas'
            );


        canvas.width = 1024;

        canvas.height = 256;


        const ctx =
            canvas.getContext('2d');


        ctx.font =
            'bold 80px Arial';

        ctx.textAlign =
            'center';

        ctx.textBaseline =
            'middle';

        ctx.shadowColor =
            color;

        ctx.shadowBlur =
            20;

        ctx.fillStyle =
            color;


        ctx.fillText(
            text,
            512,
            128
        );


        const texture =
            new THREE.CanvasTexture(
                canvas
            );


        const material =
            new THREE.SpriteMaterial({
                map: texture,
                transparent: true
            });


        const sprite =
            new THREE.Sprite(
                material
            );


        sprite.scale.set(
            2.5,
            0.63,
            1
        );


        return sprite;

    }

    function loadGarageCar(
        car,
        position,
        role
    ) {

        loader.load(

            car.model,

            gltf => {

                const model =
                    gltf.scene;


                model.traverse(
                    object => {

                        if (
                            object.isMesh
                        ) {

                            object.castShadow = true;

                            object.receiveShadow = true;

                        }

                    }
                );

                let box =
                    new THREE.Box3()
                        .setFromObject(
                            model
                        );


                const size =
                    new THREE.Vector3();


                const center =
                    new THREE.Vector3();


                box.getSize(size);

                box.getCenter(center);

                model.position.x -=
                    center.x;

                model.position.z -=
                    center.z;

                box.setFromObject(model);

                model.position.y -=
                    box.min.y;

                box.setFromObject(model);

                box.getSize(size);


                const largest =
                    Math.max(
                        size.x,
                        size.z
                    );


                if (largest > 0) {

                    const scale =
                        4.8 / largest;

                    model.scale.setScalar(
                        scale
                    );

                }

                box.setFromObject(model);

                model.position.y -=
                    box.min.y;


                model.position.x =
                    position.x;

                model.position.z =
                    position.z;


                model.rotation.y =
                    Math.PI;


                scene.add(model);

                garageModels.push(model);

                const color =
                    role === 'main'
                        ? '#3cff5c'
                        : '#ffad32';


                const label =
                    createTextSprite(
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

                console.error(
                    'Ошибка загрузки:',
                    car.model
                );

                console.error(error);

            }

        );

    }

    function renderGarageCars() {

        clearGarageCars();

        const carsToRender = [];

        const main = playerCars.find(
            car => car.id === mainCarId
        );

        const resale = playerCars.find(
            car => car.id === resaleCarId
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

        playerCars.forEach(car => {
            if (
                car.id !== mainCarId &&
                car.id !== resaleCarId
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

    const style =
        document.createElement(
            'style'
        );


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

            background:
                linear-gradient(
                    180deg,
                    rgba(0,0,0,.96),
                    rgba(0,0,0,.72)
                );

            border-bottom:
                1px solid rgba(255,255,255,.1);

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
            border-bottom:
                3px solid #ff3b30;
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

            background:
                rgba(7,7,7,.92);

            border:
                1px solid rgba(255,255,255,.1);

            border-radius: 8px;

            pointer-events: auto;

            overflow: hidden;
        }

        .side-title {
            padding: 17px;

            font-size: 19px;
            font-weight: 900;

            border-bottom:
                1px solid rgba(255,255,255,.08);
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
            border-left:
                3px solid #ff3b30;
            background:
                rgba(255,59,48,.08);
        }

        .garage-info {
            margin: 12px;

            padding: 13px;

            color: #888;

            font-size: 12px;

            line-height: 1.5;

            background:
                rgba(255,255,255,.035);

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

            background:
                rgba(7,7,7,.94);

            border:
                1px solid rgba(255,255,255,.12);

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

            transform:
                translate(-50%, -50%);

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

        .modal {
            position: fixed;

            inset: 0;

            display: flex;
            align-items: center;
            justify-content: center;

            background:
                rgba(0,0,0,.75);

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

            background:
                #111;

            border:
                1px solid rgba(255,255,255,.12);

            border-radius: 10px;

            box-shadow:
                0 25px 80px rgba(0,0,0,.6);
        }

        .modal-header {
            padding: 20px 24px;

            display: flex;
            align-items: center;

            border-bottom:
                1px solid rgba(255,255,255,.08);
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

            grid-template-columns:
                repeat(
                    auto-fill,
                    minmax(240px, 1fr)
                );

            gap: 12px;
        }

        .market-card {
            background:
                #191919;

            border:
                1px solid #292929;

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

            border:
                1px solid #333;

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

            transform:
                translateX(-50%);

            z-index: 300;

            padding: 13px 22px;

            border-radius: 6px;

            background:
                rgba(20,20,20,.96);

            border:
                1px solid rgba(255,255,255,.12);

            box-shadow:
                0 10px 40px rgba(0,0,0,.4);

            font-weight: 700;

            pointer-events: none;

            animation:
                noticeIn .2s ease;
        }

        @keyframes noticeIn {

            from {
                opacity: 0;
                transform:
                    translate(-50%, -10px);
            }

            to {
                opacity: 1;
                transform:
                    translate(-50%, 0);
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

    `;

    document.head.appendChild(style);


    const ui =
        document.createElement('div');

    ui.id = 'game-ui';

    ui.style.position = 'fixed';
    ui.style.inset = '0';
    ui.style.zIndex = '100';

    document.body.appendChild(ui);

    function showNotice(text) {

        const old =
            document.querySelector(
                '.notice'
            );


        if (old) {
            old.remove();
        }


        const notice =
            document.createElement('div');


        notice.className =
            'notice';


        notice.textContent =
            text;


        document.body.appendChild(
            notice
        );


        setTimeout(
            () => {

                notice.remove();

            },
            2500
        );

    }


    let currentPage = 'garage';

    function renderUI() {

        ui.innerHTML = '';

        const topbar =
            document.createElement('div');


        topbar.className =
            'topbar';


        topbar.innerHTML = `

            <div class="logo">
                CAR <span>TRADER</span>
            </div>

            <div class="nav">

                <button
                    class="nav-button ${currentPage === 'garage' ? 'active' : ''}"
                    data-page="garage"
                >
                    🏠 ГАРАЖ
                </button>

                <button
                    class="nav-button ${currentPage === 'market' ? 'active' : ''}"
                    data-page="market"
                >
                    🏪 РЫНОК
                </button>

                <button
                    class="nav-button ${currentPage === 'tuning' ? 'active' : ''}"
                    data-page="tuning"
                >
                    🔧 ТЮНИНГ
                </button>

                <button
                    class="nav-button ${currentPage === 'races' ? 'active' : ''}"
                    data-page="races"
                >
                    🏁 ГОНКИ
                </button>

            </div>

            <div class="money">
                ${money.toLocaleString('ru-RU')} ₽
            </div>

        `;


        ui.appendChild(topbar);


        if (
            currentPage === 'garage'
        ) {

            renderGarageUI();

        }

        document
            .querySelectorAll('.nav-button')
            .forEach(button => {

                button.addEventListener(
                    'click',
                    () => {

                        const page =
                            button.dataset.page;


                        openPage(page);

                    }
                );

            });

            updateCarInfo();

    }

    function renderGarageUI() {

        const side =
            document.createElement('div');


        side.className =
            'side-panel';


        side.innerHTML = `

            <div class="side-title">
                ГАРАЖ
            </div>

            <div
                class="side-item active"
                data-garage-action="cars"
            >
                🚗 Машины
            </div>

            <div
                class="side-item"
                data-garage-action="inventory"
            >
                🧰 Инвентарь
            </div>

            <div
                class="side-item"
                data-garage-action="upgrades"
            >
                ⚙ Улучшения
            </div>

            <div
                class="side-item"
                data-garage-action="achievements"
            >
                🏆 Достижения
            </div>

            <div class="garage-info">

                <strong>Ваш гараж</strong>

                <br><br>

                Всего автомобилей:
                ${playerCars.length}

                <br><br>

                Основная:
                ${
                    getMainCar()
                        ? getMainCar().name
                        : 'нет'
                }

                <br>

                Перекупская:
                ${
                    getResaleCar()
                        ? getResaleCar().name
                        : 'нет'
                }

            </div>

        `;


        ui.appendChild(side);


        side
            .querySelectorAll(
                '[data-garage-action]'
            )
            .forEach(item => {

                item.addEventListener(
                    'click',
                    () => {

                        showNotice(
                            'Этот раздел добавим следующим этапом'
                        );

                    }
                );

            });

        if (
            playerCars.length === 0
        ) {

            const empty =
                document.createElement('div');


            empty.className =
                'empty-garage';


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



        const bottom =
            document.createElement('div');


        bottom.className =
            'bottom-panel';


        const main =
            getMainCar();


        const resale =
            getResaleCar();


        if (main) {

            bottom.appendChild(
                createCarCard(
                    main,
                    'main'
                )
            );

        }


        if (resale) {

            bottom.appendChild(
                createCarCard(
                    resale,
                    'resale'
                )
            );

        }

        const otherCars =
            playerCars.filter(
                car =>
                    car.id !== mainCarId &&
                    car.id !== resaleCarId
            );


        otherCars.forEach(
            car => {

                bottom.appendChild(
                    createCarCard(
                        car,
                        'other'
                    )
                );

            }
        );


        ui.appendChild(bottom);

    }


    function createCarCard(
        car,
        role
    ) {

        const card =
            document.createElement('div');


        card.className =
            'car-card';


        if (
            role === 'main'
        ) {

            card.classList.add(
                'main'
            );

        }


        if (
            role === 'resale'
        ) {

            card.classList.add(
                'resale'
            );

        }


        let roleText = 'В ГАРАЖЕ';

        let roleClass = '';


        if (
            role === 'main'
        ) {

            roleText =
                '● ОСНОВНАЯ МАШИНА';

            roleClass =
                'main';

        }


        if (
            role === 'resale'
        ) {

            roleText =
                '● МАШИНА ДЛЯ ПЕРЕКУПСТВА';

            roleClass =
                'resale';

        }


        card.innerHTML = `

            <div class="role ${roleClass}">
                ${roleText}
            </div>

            <div class="car-name">
                ${car.name}
            </div>

            <div class="car-year">
                ${car.year} · ${car.horsepower} л.с. · ${car.maxSpeed} км/ч
            </div>

            <div class="garage-buttons">

                <button
                    class="small-button"
                    data-action="main"
                >
                    Основная
                </button>

                <button
                    class="small-button"
                    data-action="resale"
                >
                    Перекуп
                </button>

                <button
                    class="small-button"
                    data-action="sell"
                >
                    Продать
                </button>

            </div>

        `;


        card
            .querySelector(
                '[data-action="main"]'
            )
            .addEventListener(
                'click',
                event => {

                    event.stopPropagation();

                    setMainCar(car.id);

                }
            );


        card
            .querySelector(
                '[data-action="resale"]'
            )
            .addEventListener(
                'click',
                event => {

                    event.stopPropagation();

                    setResaleCar(car.id);

                }
            );


        card
            .querySelector(
                '[data-action="sell"]'
            )
            .addEventListener(
                'click',
                event => {

                    event.stopPropagation();

                    sellCar(car.id);

                }
            );


        return card;

    }

    function updateCarInfo() {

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

    document.getElementById('car-name').textContent =
        car.name;

    document.getElementById('car-year').textContent =
        car.year;

    document.getElementById('car-price').textContent =
        car.price.toLocaleString('ru-RU');

    const condition = Math.max(
        0,
        Math.min(100, Number(car.condition) || 0)
    );

    document.getElementById('condition-value').textContent =
        `${condition}%`;

    document.getElementById('condition-bar').style.width =
        `${condition}%`;

    document.getElementById('horsepower').textContent =
        car.horsepower;

    document.getElementById('max-speed').textContent =
        car.maxSpeed;

}

    function getMainCar() {

        return playerCars.find(
            car =>
                car.id === mainCarId
        );

    }


    function getResaleCar() {

        return playerCars.find(
            car =>
                car.id === resaleCarId
        );

    }

    function setMainCar(id) {

        const car =
            playerCars.find(
                item =>
                    item.id === id
            );


        if (!car) {
            return;
        }


        mainCarId = id;

        if (
            resaleCarId === id
        ) {

            resaleCarId = null;

        }


        renderGarageCars();

        renderUI();


        showNotice(
            `${car.name} теперь основная машина`
        );

    }

    function setResaleCar(id) {

        const car =
            playerCars.find(
                item =>
                    item.id === id
            );


        if (!car) {
            return;
        }


        resaleCarId = id;

        if (
            mainCarId === id
        ) {

            mainCarId = null;

        }


        renderGarageCars();

        renderUI();


        showNotice(
            `${car.name} назначена машиной для перепродажи`
        );

    }


    function sellCar(id) {

        const car =
            playerCars.find(
                item =>
                    item.id === id
            );


        if (!car) {
            return;
        }


        const sellPrice =
            Math.round(
                car.price *
                (car.condition / 100) *
                1.15
            );


        const confirmed =
            confirm(
                `Продать ${car.name} за ${sellPrice.toLocaleString('ru-RU')} ₽?`
            );


        if (!confirmed) {
            return;
        }


        money += sellPrice;


        playerCars =
            playerCars.filter(
                item =>
                    item.id !== id
            );


        if (
            mainCarId === id
        ) {

            mainCarId = null;

        }


        if (
            resaleCarId === id
        ) {

            resaleCarId = null;

        }


        if (
            playerCars.length > 0 &&
            mainCarId === null
        ) {

            mainCarId =
                playerCars[0].id;

        }


        renderGarageCars();

        renderUI();


        showNotice(
            `${car.name} продана за ${sellPrice.toLocaleString('ru-RU')} ₽`
        );

    }

    function openPage(page) {

        currentPage = page;


        if (
            page === 'garage'
        ) {

            renderUI();

            return;

        }


        if (
            page === 'market'
        ) {

            renderUI();

            openMarket();

            return;

        }


        if (
            page === 'tuning'
        ) {

            renderUI();

            openTuning();

            return;

        }


        if (
            page === 'races'
        ) {

            renderUI();

            openRaces();

            return;

        }

    }

    function openMarket() {

        const modal =
            document.createElement('div');


        modal.className =
            'modal';


        modal.innerHTML = `

            <div class="modal-window">

                <div class="modal-header">

                    <h2>
                        РЫНОК АВТОМОБИЛЕЙ
                    </h2>

                    <button
                        class="close-button"
                        data-close
                    >
                        ×
                    </button>

                </div>

                <div class="market-grid"></div>

            </div>

        `;


        document.body.appendChild(
            modal
        );


        const grid =
            modal.querySelector(
                '.market-grid'
            );


        marketCars.forEach(
            car => {

                const card =
                    document.createElement(
                        'div'
                    );


                card.className =
                    'market-card';


                card.innerHTML = `

                    <div class="market-name">
                        ${car.name}
                    </div>

                    <div class="market-year">
                        ${car.year}
                    </div>

                    <div class="market-price">
                        ${car.price.toLocaleString('ru-RU')} ₽
                    </div>

                    <div class="stats">

                        Мощность:
                        ${car.horsepower} л.с.

                        <br>

                        Максимальная скорость:
                        ${car.maxSpeed} км/ч

                        <br>

                        Состояние:
                        ${car.condition}%

                    </div>

                    <button
                        class="action-button"
                        data-buy
                    >
                        КУПИТЬ
                    </button>

                `;


                card
                    .querySelector(
                        '[data-buy]'
                    )
                    .addEventListener(
                        'click',
                        () => {

                            buyCar(
                                car,
                                modal
                            );

                        }
                    );


                grid.appendChild(
                    card
                );

            }
        );


        modal
            .querySelector(
                '[data-close]'
            )
            .addEventListener(
                'click',
                () => {

                    modal.remove();

                    currentPage =
                        'garage';

                    renderUI();

                }
            );

    }

    function buyCar(
        marketCar,
        marketModal
    ) {

        if (
            money < marketCar.price
        ) {

            showNotice(
                'Недостаточно денег'
            );

            return;

        }


        money -=
            marketCar.price;


        const newCar = {

            id:
                marketCar.id +
                '_' +
                Date.now(),

            name:
                marketCar.name,

            year:
                marketCar.year,

            model:
                marketCar.model,

            price:
                marketCar.price,

            horsepower:
                marketCar.horsepower,

            maxSpeed:
                marketCar.maxSpeed,

            condition:
                marketCar.condition

        };


        playerCars.push(
            newCar
        );

        if (
            mainCarId === null
        ) {

            mainCarId =
                newCar.id;

        }

        else if (
            resaleCarId === null &&
            playerCars.length >= 2
        ) {

            resaleCarId =
                newCar.id;

        }


        marketModal.remove();


        renderGarageCars();

        currentPage =
            'garage';

        renderUI();


        showNotice(
            `${newCar.name} добавлена в гараж`
        );

    }

    function openTuning() {

        const car =
            getMainCar();


        const modal =
            document.createElement(
                'div'
            );


        modal.className =
            'modal';


        modal.innerHTML = `

            <div class="modal-window">

                <div class="modal-header">

                    <h2>
                        🔧 ТЮНИНГ
                    </h2>

                    <button
                        class="close-button"
                        data-close
                    >
                        ×
                    </button>

                </div>

                <div class="choice-window">

                    ${
                        car

                        ? `

                            <div class="choice-title">

                                ${car.name}

                            </div>

                            <div class="stats">

                                Мощность:
                                ${car.horsepower} л.с.

                                <br>

                                Максимальная скорость:
                                ${car.maxSpeed} км/ч

                            </div>

                            <button
                                class="action-button"
                                data-upgrade
                            >
                                УЛУЧШИТЬ ДВИГАТЕЛЬ · 10 000 ₽
                            </button>

                        `

                        :

                        `

                            <div class="choice-title">
                                У вас нет основной машины
                            </div>

                            <div class="stats">
                                Купите автомобиль на рынке.
                            </div>

                        `

                    }

                </div>

            </div>

        `;


        document.body.appendChild(
            modal
        );


        modal
            .querySelector(
                '[data-close]'
            )
            .addEventListener(
                'click',
                () => {

                    modal.remove();

                    currentPage =
                        'garage';

                    renderUI();

                }
            );


        const upgrade =
            modal.querySelector(
                '[data-upgrade]'
            );


        if (upgrade) {

            upgrade.addEventListener(
                'click',
                () => {

                    if (
                        money < 10000
                    ) {

                        showNotice(
                            'Недостаточно денег'
                        );

                        return;

                    }


                    money -= 10000;


                    car.horsepower += 10;

                    car.maxSpeed += 5;


                    modal.remove();

                    renderUI();


                    showNotice(
                        'Двигатель улучшен'
                    );

                }
            );

        }

    }

    function openRaces() {

        const car =
            getMainCar();


        const modal =
            document.createElement(
                'div'
            );


        modal.className =
            'modal';


        modal.innerHTML = `

            <div class="modal-window">

                <div class="modal-header">

                    <h2>
                        🏁 ГОНОКИ
                    </h2>

                    <button
                        class="close-button"
                        data-close
                    >
                        ×
                    </button>

                </div>

                <div class="choice-window">

                    ${
                        car

                        ? `

                            <div class="choice-title">

                                ${car.name}

                            </div>

                            <div class="stats">

                                Мощность:
                                ${car.horsepower} л.с.

                                <br>

                                Максимальная скорость:
                                ${car.maxSpeed} км/ч

                            </div>

                            <div class="choice-buttons">

                                <button
                                    class="choice-button"
                                    data-race="street"
                                >
                                    🏙 Уличная гонка
                                    <br>
                                    <small>
                                        Награда: 5 000 ₽
                                    </small>
                                </button>

                                <button
                                    class="choice-button"
                                    data-race="highway"
                                >
                                    🛣 Заезд по трассе
                                    <br>
                                    <small>
                                        Награда: 10 000 ₽
                                    </small>
                                </button>

                                <button
                                    class="choice-button"
                                    data-race="championship"
                                >
                                    🏆 Чемпионат
                                    <br>
                                    <small>
                                        Скоро
                                    </small>
                                </button>

                            </div>

                        `

                        :

                        `

                            <div class="choice-title">
                                Сначала нужна основная машина
                            </div>

                        `

                    }

                </div>

            </div>

        `;


        document.body.appendChild(
            modal
        );


        modal
            .querySelector(
                '[data-close]'
            )
            .addEventListener(
                'click',
                () => {

                    modal.remove();

                    currentPage =
                        'garage';

                    renderUI();

                }
            );


        modal
            .querySelectorAll(
                '[data-race]'
            )
            .forEach(
                button => {

                    button.addEventListener(
                        'click',
                        () => {

                            const type =
                                button.dataset.race;


                            if (
                                type ===
                                'championship'
                            ) {

                                showNotice(
                                    'Чемпионат добавим следующим этапом'
                                );

                                return;

                            }


                            const reward =
                                type === 'street'
                                    ? 5000
                                    : 10000;


                            money += reward;


                            modal.remove();

                            renderUI();


                            showNotice(
                                `Гонка завершена! +${reward.toLocaleString('ru-RU')} ₽`
                            );

                        }
                    );

                }
            );

    }


    renderGarageCars();

    renderUI();

    window.addEventListener(
        'resize',
        () => {

            camera.aspect =
                window.innerWidth /
                window.innerHeight;


            camera.updateProjectionMatrix();


            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );

        }
    );

    function animate() {

        requestAnimationFrame(
            animate
        );


        controls.update();


        renderer.render(
            scene,
            camera
        );

    }


    animate();
