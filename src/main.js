
import * as THREE from "three";

/* =========================
   THE LAST SIGNAL
   GAME PROTOTYPE 01
========================= */

const game = document.getElementById("game");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87928a);
scene.fog = new THREE.FogExp2(0x87928a, 0.012);

const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

game.prepend(renderer.domElement);

renderer.domElement.style.position = "absolute";
renderer.domElement.style.inset = "0";
renderer.domElement.style.zIndex = "0";

/* =========================
   LIGHTING
========================= */

const ambient = new THREE.HemisphereLight(
  0xc4d2d0,
  0x34352b,
  1.5
);

scene.add(ambient);

const sun = new THREE.DirectionalLight(0xffe0b0, 2);
sun.position.set(40, 70, 20);
sun.castShadow = true;
scene.add(sun);

/* =========================
   WORLD
========================= */

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(300, 300),
  new THREE.MeshStandardMaterial({
    color: 0x55594a,
    roughness: 1
  })
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

/* =========================
   PLAYER
========================= */

const player = new THREE.Group();

const body = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.35, 0.8, 4, 8),
  new THREE.MeshStandardMaterial({
    color: 0x303b38
  })
);

body.position.y = 0.9;
body.castShadow = true;
player.add(body);

const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.23, 16, 16),
  new THREE.MeshStandardMaterial({
    color: 0xb78d70
  })
);

head.position.y = 1.65;
player.add(head);

player.position.set(0, 0, 0);
scene.add(player);

/* =========================
   CAMERA
========================= */

let cameraAngle = 0;
let cameraHeight = 3;
let cameraDistance = 6;

function updateCamera() {
  camera.position.set(
    player.position.x + Math.sin(cameraAngle) * cameraDistance,
    player.position.y + cameraHeight,
    player.position.z + Math.cos(cameraAngle) * cameraDistance
  );

  camera.lookAt(
    player.position.x,
    player.position.y + 1,
    player.position.z
  );
}

/* =========================
   TREES
========================= */

function createTree(x, z) {
  const tree = new THREE.Group();

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.28, 2.5, 7),
    new THREE.MeshStandardMaterial({
      color: 0x55402c
    })
  );

  trunk.position.y = 1.25;
  trunk.castShadow = true;
  tree.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.ConeGeometry(1.5, 4, 8),
    new THREE.MeshStandardMaterial({
      color: 0x354b38
    })
  );

  leaves.position.y = 3.5;
  leaves.castShadow = true;
  tree.add(leaves);

  tree.position.set(x, 0, z);
  scene.add(tree);
}

for (let i = 0; i < 90; i++) {
  const x = (Math.random() - 0.5) * 180;
  const z = (Math.random() - 0.5) * 180;

  if (Math.abs(x) < 8 && Math.abs(z) < 8) continue;

  createTree(x, z);
}

/* =========================
   ABANDONED BUILDINGS
========================= */

function createBuilding(x, z, width, height, depth) {
  const building = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({
      color: 0x77756c,
      roughness: 1
    })
  );

  building.position.set(x, height / 2, z);
  building.castShadow = true;
  building.receiveShadow = true;

  scene.add(building);
}

createBuilding(12, -15, 12, 8, 10);
createBuilding(-18, -22, 10, 6, 12);
createBuilding(25, 20, 14, 9, 10);
createBuilding(-28, 18, 12, 7, 13);

/* =========================
   ABANDONED CAR
========================= */

const car = new THREE.Group();

const carBody = new THREE.Mesh(
  new THREE.BoxGeometry(4, 1.2, 2),
  new THREE.MeshStandardMaterial({
    color: 0x454c4b,
    roughness: 1
  })
);

carBody.position.y = 0.9;
car.add(carBody);

const carTop = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 0.9, 1.7),
  new THREE.MeshStandardMaterial({
    color: 0x303736
  })
);

carTop.position.set(0, 1.8, 0);
car.add(carTop);

for (const x of [-1.3, 1.3]) {
  for (const z of [-1, 1]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.25, 12),
      new THREE.MeshStandardMaterial({
        color: 0x171717
      })
    );

    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, 0.45, z);
    car.add(wheel);
  }
}

car.position.set(8, 0, 5);
car.rotation.y = -0.5;
scene.add(car);

/* =========================
   RESOURCES
========================= */

const resources = [];

const resourceTypes = [
  {
    type: "food",
    color: 0x9c693d,
    name: "طعام"
  },
  {
    type: "water",
    color: 0x378fc1,
    name: "ماء"
  },
  {
    type: "wood",
    color: 0x765037,
    name: "خشب"
  }
];

function createResource(x, z, data) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.7, 0.7),
    new THREE.MeshStandardMaterial({
      color: data.color
    })
  );

  mesh.position.set(x, 0.5, z);
  mesh.castShadow = true;
  mesh.userData = data;

  scene.add(mesh);
  resources.push(mesh);
}

for (let i = 0; i < 24; i++) {
  const data = resourceTypes[i % 3];

  createResource(
    (Math.random() - 0.5) * 70,
    (Math.random() - 0.5) * 70,
    data
  );
}

/* =========================
   SURVIVAL SYSTEM
========================= */

const survival = {
  health: 100,
  hunger: 100,
  thirst: 100,
  food: 0,
  water: 0,
  wood: 0
};

function updateHUD() {
  for (const key of ["health", "hunger", "thirst"]) {
    document.getElementById(key + "Bar").style.width =
      survival[key] + "%";

    document.getElementById(key + "Value").textContent =
      Math.floor(survival[key]);
  }

  document.getElementById("foodCount").textContent = survival.food;
  document.getElementById("waterCount").textContent = survival.water;
  document.getElementById("woodCount").textContent = survival.wood;
}

/* =========================
   INTERACTION
========================= */

const interaction = document.getElementById("interaction");
const toast = document.getElementById("toast");

let nearbyResource = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function collectResource() {
  if (!nearbyResource) return;

  const type = nearbyResource.userData.type;

  if (type === "food") survival.food++;
  if (type === "water") survival.water++;
  if (type === "wood") survival.wood++;

  scene.remove(nearbyResource);
  resources.splice(resources.indexOf(nearbyResource), 1);

  nearbyResource = null;
  interaction.classList.add("hidden");

  updateHUD();
  showToast("تم جمع المورد");
}

/* =========================
   INPUT
========================= */

const keys = {};

window.addEventListener("keydown", (event) => {
  keys[event.key.toLowerCase()] = true;

  if (event.key.toLowerCase() === "e") {
    collectResource();
  }
});

window.addEventListener("keyup", (event) => {
  keys[event.key.toLowerCase()] = false;
});

let mouseDown = false;
let previousMouseX = 0;

renderer.domElement.addEventListener("mousedown", (event) => {
  mouseDown = true;
  previousMouseX = event.clientX;
});

window.addEventListener("mouseup", () => {
  mouseDown = false;
});

window.addEventListener("mousemove", (event) => {
  if (!mouseDown) return;

  const movement = event.clientX - previousMouseX;
  cameraAngle -= movement * 0.005;
  previousMouseX = event.clientX;
});

/* =========================
   GAME START
========================= */

let gameStarted = false;

document.getElementById("startButton").addEventListener("click", () => {
  gameStarted = true;
  document.getElementById("intro").classList.add("hidden");
  showToast("مرحباً بك يا آدم");
});

/* =========================
   DAY AND NIGHT
========================= */

let gameTime = 7.5;

function updateTime(delta) {
  gameTime += delta * 0.025;

  if (gameTime >= 24) gameTime = 0;

  const hours = Math.floor(gameTime);
  const minutes = Math.floor((gameTime % 1) * 60);

  document.getElementById("clock").textContent =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0");

  const daylight = Math.max(
    0.15,
    Math.sin((gameTime / 24) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5
  );

  ambient.intensity = 0.3 + daylight * 1.2;
  sun.intensity = daylight * 2;
}

/* =========================
   MAIN LOOP
========================= */

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);

  if (gameStarted) {
    const direction = new THREE.Vector3();

    if (keys["w"]) direction.z -= 1;
    if (keys["s"]) direction.z += 1;
    if (keys["a"]) direction.x -= 1;
    if (keys["d"]) direction.x += 1;

    if (direction.length() > 0) {
      direction.normalize();

      const speed = keys["shift"] ? 9 : 4;

      const angle = cameraAngle;

      const moveX =
        direction.x * Math.cos(angle) -
        direction.z * Math.sin(angle);

      const moveZ =
        direction.x * Math.sin(angle) +
        direction.z * Math.cos(angle);

      player.position.x += moveX * speed * delta;
      player.position.z += moveZ * speed * delta;

      player.rotation.y = Math.atan2(moveX, moveZ);
    }

    survival.hunger = Math.max(
      0,
      survival.hunger - delta * 0.12
    );

    survival.thirst = Math.max(
      0,
      survival.thirst - delta * 0.2
    );

    if (survival.hunger <= 0 || survival.thirst <= 0) {
      survival.health = Math.max(
        0,
        survival.health - delta * 1.5
      );
    }

    if (survival.food > 0 && keys["f"]) {
      survival.food--;
      survival.hunger = Math.min(100, survival.hunger + 25);
      keys["f"] = false;
      showToast("تناول آدم الطعام");
    }

    if (survival.water > 0 && keys["q"]) {
      survival.water--;
      survival.thirst = Math.min(100, survival.thirst + 35);
      keys["q"] = false;
      showToast("شرب آدم الماء");
    }

    nearbyResource = null;

    let nearestDistance = 2.5;

    for (const resource of resources) {
      resource.rotation.y += delta * 0.7;

      const distance = player.position.distanceTo(
        resource.position
      );

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearbyResource = resource;
      }
    }

    interaction.classList.toggle(
      "hidden",
      !nearbyResource
    );

    updateHUD();
    updateTime(delta);
  }

  updateCamera();
  renderer.render(scene, camera);
}

updateHUD();
updateCamera();
animate();

/* =========================
   WINDOW RESIZE
========================= */

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
