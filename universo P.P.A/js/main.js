import * as THREE from 'three';

export function crearCohete() {

  const cohete = new THREE.Group(); // agrupamos todas las piezas para moverlas juntas

  // --- Cuerpo principal ---
  const cuerpoGeo = new THREE.CylinderGeometry(0.4, 0.4, 2, 32);
  const cuerpoMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const cuerpo = new THREE.Mesh(cuerpoGeo, cuerpoMat);
  cohete.add(cuerpo);

  // --- Punta (nariz) ---
  const puntaGeo = new THREE.ConeGeometry(0.4, 0.8, 32);
  const puntaMat = new THREE.MeshStandardMaterial({ color: 0xff3333 });
  const punta = new THREE.Mesh(puntaGeo, puntaMat);
  punta.position.y = 1.4; // encima del cuerpo (cuerpo mide 2, entonces mitad = 1, + mitad del cono 0.4)
  cohete.add(punta);

  // --- Ventanita ---
  const ventanaGeo = new THREE.SphereGeometry(0.15, 16, 16);
  const ventanaMat = new THREE.MeshStandardMaterial({ color: 0x66ccff, emissive: 0x113355 });
  const ventana = new THREE.Mesh(ventanaGeo, ventanaMat);
ventana.position.set (0, 0.3, 0.38);
cohete.add(ventana);
// --- Aletas (forma triangular simétrica, pegada al cuerpo) ---
  const radioCuerpo = 0.4;

  const aletaShape = new THREE.Shape();
  aletaShape.moveTo(radioCuerpo, 0.3);
  aletaShape.lineTo(radioCuerpo + 0.6, 0);
  aletaShape.lineTo(radioCuerpo, -0.3);
  aletaShape.lineTo(radioCuerpo, 0.3);

  const aletaExtrudeSettings = { depth: 0.05, bevelEnabled: false };
  const aletaGeo = new THREE.ExtrudeGeometry(aletaShape, aletaExtrudeSettings);
  aletaGeo.translate(0, 0, -0.025);
  const aletaMat = new THREE.MeshStandardMaterial({ color: 0xff3333, side: THREE.DoubleSide });

  for (let i = 0; i < 4; i++) {
    const aleta = new THREE.Mesh(aletaGeo, aletaMat);
    aleta.position.set(0, -1, 0);
    aleta.rotation.y = (Math.PI / 2) * i;
    cohete.add(aleta);
  }
  // --- Llamas del motor ---
  const llamaGeo = new THREE.ConeGeometry(0.25, 0.6, 32);
  const llamaMat = new THREE.MeshStandardMaterial({
    color: 0xffaa00,
    emissive: 0xff5500, // le da un brillo propio, como si emitiera luz
    emissiveIntensity: 0.8,
  });
  const llama = new THREE.Mesh(llamaGeo, llamaMat);
  llama.position.y = -1.3; // debajo de la base del cuerpo (que termina en y = -1)
  llama.rotation.x = Math.PI; // lo voltea: la punta del cono queda apuntando hacia abajo
  cohete.add(llama);
  return cohete;
}
export function crearEstrellasIniciales(texto = 'P.P.A') {
  // 1. Creamos un canvas invisible para dibujar el texto
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'white';
  ctx.font = 'bold 80px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(texto, canvas.width / 2, canvas.height / 2);

  // 2. Leemos los píxeles del canvas
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixeles = imageData.data; // array de [r,g,b,a, r,g,b,a, ...]

  // 3. Por cada píxel "blanco" (parte del texto), guardamos una posición 3D
  const posiciones = [];
  const salto = 1; // cada cuántos píxeles tomamos una muestra (más chico = más denso)

  for (let y = 0; y < canvas.height; y += salto) {
    for (let x = 0; x < canvas.width; x += salto) {
      const indice = (y * canvas.width + x) * 4;
      const brillo = pixeles[indice]; // como es blanco/negro, con el canal rojo alcanza

      if (brillo > 128) {
        // Convertimos la posición del píxel (2D) a coordenadas 3D centradas
        const posX = (x - canvas.width / 2) * 0.15;
        const posY = -(y - canvas.height / 2) * 0.15; // negativo porque en canvas Y crece hacia abajo
        const posZ = (Math.random() - 0.5) * 2; // un poco de profundidad aleatoria

        posiciones.push(posX, posY, posZ);
      }
    }
  }

  // 4. Creamos la geometría de puntos con esas posiciones
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(posiciones, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.08,
  });

  return new THREE.Points(geometria, material);
}
