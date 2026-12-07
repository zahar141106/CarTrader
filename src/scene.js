
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// SCENE

export const scene = new THREE.Scene();

scene.background = new THREE.Color(0x090909);

// CAMERA

export const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(13, 6, 13);

// RENDERER

export const renderer = new THREE.WebGLRenderer({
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
    Math.min(window.devicePixelRatio, 1.5)
);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

document.body.appendChild(renderer.domElement);

// CONTROLS

export const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 7;
controls.maxDistance = 35;
controls.maxPolarAngle = Math.PI / 2.05;
controls.minPolarAngle = 0.35;

controls.target.set(0, 1.2, 0);

// LIGHTING

const ambient = new THREE.HemisphereLight(
    0xffffff,
    0x222222,
    1.5
);

scene.add(ambient);

const mainLight = new THREE.DirectionalLight(
    0xffffff,
    2.5
);

mainLight.position.set(5, 10, 5);
mainLight.castShadow = true;

mainLight.shadow.mapSize.width = 512;
mainLight.shadow.mapSize.height = 512;

scene.add(mainLight);

// MATERIALS

export const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x363636,
    roughness: 0.9
});

export const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x49342c,
    roughness: 0.95
});

export const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x151515,
    roughness: 0.75
});

export const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x555555,
    roughness: 0.45,
    metalness: 0.65
});

export const whiteMaterial = new THREE.MeshStandardMaterial({
    color: 0xd0d0d0,
    roughness: 0.5
});
