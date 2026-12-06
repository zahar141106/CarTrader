# Garage Business

**Garage Business** is a browser-based 3D car business simulator built with JavaScript and Three.js.

The goal is to build your own automotive business by purchasing cars, managing your garage, upgrading vehicles, and making profitable deals.

## 🎮 Live Demo

[Play Garage Business](https://zahar141106.github.io/cargame/)

## ✨ Features

- **3D Garage** — explore your personal garage with 3D car models
- **Car Market** — browse available vehicles and purchase cars
- **Vehicle Management** — manage your collection and assign your main or resale vehicles
- **Car Reselling** — sell vehicles and earn money based on their condition
- **Vehicle Statistics** — view horsepower, maximum speed, year, and condition
- **Engine Upgrades** — improve vehicle performance
- **Multiple Vehicles** — collect different cars and display them in your garage
- **Race Section** — access the racing part of the game

## 🛠️ Technologies

- JavaScript (ES6+)
- Three.js
- Vite
- HTML5
- CSS3
- GLB / glTF 3D models

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/zahar141106/cargame.git
```

2. Navigate to the project directory:

```bash
cd cargame
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## 📦 Production Build

To create a production build:

```bash
npm run build
```

The optimized production files will be generated in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment

The project is deployed using **GitHub Pages** and GitHub Actions.

Every push to the `main` branch triggers an automated build and deployment workflow.

Live version: https://zahar141106.github.io/cargame/

## 📁 Project Structure

```text
cargame/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── models/
│       ├── audi80.glb
│       ├── audi100c4.glb
│       ├── vaz-priora.glb
│       ├── vaz2105.glb
│       ├── vaz2107.glb
│       └── vaz2112.glb
├── index.html
├── main.js
├── package.json
└── vite.config.js
```

## 🚧 Development Status

Garage Business is an ongoing personal project. New gameplay mechanics, vehicles, and improvements are planned as development continues.

## 👨‍💻 Author

**Zahar**

[GitHub Profile](https://github.com/zahar141106)