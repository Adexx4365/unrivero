import * as THREE from 'three';
import { crearCohete, crearEstrellasIniciales } from './js/main.js';

// ...


// 1. La escena: el "espacio" donde va a existir todo
const escena = new THREE.Scene();
const inicialesEstrellas = crearEstrellasIniciales('P.P.A');
inicialesEstrellas.position.set(0, 5, -10); // ajusta según dónde quieras verlas
escena.add(inicialesEstrellas);
inicialesEstrellas.visible = false; // oculta hasta que despegue el cohete

// 2. La cámara: los "ojos" a través de los cuales vemos la escena
const camara = new THREE.PerspectiveCamera(
  75,                                    // campo de visión (grados)
  window.innerWidth / window.innerHeight, // proporción de la pantalla
  0.1,                                   // qué tan cerca puede ver
  1000                                   
);
camara.position.z = 5;
let despegando = false;
let velocidad = 0;


// 3. El renderer: quien "dibuja" la escena en pantalla usando la cámara
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 4. Función que se repite constantemente para animar
function animar() {
  requestAnimationFrame(animar);
  estrellas.rotation.y += 0.0005;

  if (despegando) {
    velocidad += 0.001;

    const destino = new THREE.Vector3(0, 5, -10);
    const direccion = destino.clone().sub(miCohete.position).normalize();

    miCohete.position.addScaledVector(direccion, velocidad);
    camara.position.y += velocidad * 0.3;

    const distancia = miCohete.position.distanceTo(destino);
    if (distancia < 1.5) {
      miCohete.visible = false;
      planetaCarta.visible = true;
      despegando = false;
    }
  }

  renderer.render(escena, camara);
}

// 6. Crear muchas estrellas usando geometría de puntos
const geometriaEstrellas = new THREE.BufferGeometry();
const cantidadEstrellas = 2000;

// Cada estrella necesita 3 valores: posición X, Y, Z
const posiciones = new Float32Array(cantidadEstrellas * 3);

for (let i = 0; i < cantidadEstrellas * 3; i++) {
  // Las esparcimos en un cubo grande alrededor de la cámara
  posiciones[i] = (Math.random() - 0.5) * 100;
}

geometriaEstrellas.setAttribute(
  'position',
  new THREE.BufferAttribute(posiciones, 3)
);

const materialEstrellas = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.15,
});

const estrellas = new THREE.Points(geometriaEstrellas, materialEstrellas);
escena.add(estrellas);
// 7. Crear la Tierra con textura
const loader = new THREE.TextureLoader();
const texturaTierra = loader.load('texturas/tierra.jpg');

const geometriaTierra = new THREE.SphereGeometry(1, 32, 32);
const materialTierra = new THREE.MeshStandardMaterial({
  map: texturaTierra,
});
const tierra = new THREE.Mesh(geometriaTierra, materialTierra);
tierra.position.set(0, -2, 0);
escena.add(tierra);
// --- Planeta de la carta ---
const texturaPlanetaCarta = loader.load('texturas/planeta-carta.jpg');

const geometriaPlanetaCarta = new THREE.SphereGeometry(1.2, 32, 32);
const materialPlanetaCarta = new THREE.MeshStandardMaterial({
  map: texturaPlanetaCarta,
});
const planetaCarta = new THREE.Mesh(geometriaPlanetaCarta, materialPlanetaCarta);
planetaCarta.position.set(0, 5, -10); // misma zona donde están las iniciales
planetaCarta.visible = false; // oculto hasta que el cohete llegue
escena.add(planetaCarta);

// 8. Luces (igual que antes)
const luz = new THREE.DirectionalLight(0xffffff, 2);
luz.position.set(5, 5, 5);
escena.add(luz);

const luzAmbiente = new THREE.AmbientLight(0xffffff, 0.3);
escena.add(luzAmbiente);

const miCohete = crearCohete();
escena.add(miCohete);
miCohete.position.set(0, 0.5, 0);

// 5. Ajustar si cambia el tamaño de la ventana
window.addEventListener('resize', () => {
  camara.aspect = window.innerWidth / window.innerHeight;
  camara.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- Botón de despegue ---
const boton = document.getElementById('btnDespegar');
boton.addEventListener('click', () => {
  despegando = true;
  boton.style.display = 'none';
  inicialesEstrellas.visible = true;
});
 
animar();
// --- Detectar clic en el planeta de la carta ---
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('click', (evento) => {
  mouse.x = (evento.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(evento.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camara);
  const intersecciones = raycaster.intersectObject(planetaCarta);

  if (intersecciones.length > 0 && planetaCarta.visible) {
    document.getElementById('cartaOverlay').classList.remove('oculto');
  }
});

document.getElementById('btnCerrarCarta').addEventListener('click', () => {
  document.getElementById('cartaOverlay').classList.add('oculto');
});