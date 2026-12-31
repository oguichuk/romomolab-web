/* ==========================================================================
   ROMOMO Lab — Automotive Studio 3D Vehicle Viewer (Full-Bleed Hero Slide)
   - Realistic studio lighting (neutral warm overhead softbox, zero neon glow)
   - Auto-loads custom vehicle model if placed at: assets/models/romomo-car.glb
   - Live preview button supports local .glb / .gltf / .obj / .stl files
   ========================================================================== */

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";

const CUSTOM_MODEL_PATH = "assets/models/romomo-car.glb";

const canvas = document.getElementById("hero3dCanvas");
const statusLabel = document.getElementById("studioModelName");
const modelInput = document.getElementById("customModelInput");
const loadModelBtn = document.getElementById("loadModelBtn");
const resetViewBtn = document.getElementById("resetViewBtn");

if (canvas) {
  initStudio3D();
}

function initStudio3D() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0.5, 2.05, 6.2);
  camera.lookAt(0.4, -0.1, 0);

  // Neutral Automotive Design Studio Lighting (Warm Key + Cool Fill + Overhead Softbox)
  const hemi = new THREE.HemisphereLight(0xf6f7f9, 0x22252b, 1.1);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.4);
  keyLight.position.set(5, 8, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xdce6f2, 1.4);
  rimLight.position.set(-6, 4, -5);
  scene.add(rimLight);

  const rig = new THREE.Group();
  scene.add(rig);

  // Subtle Architectural Turntable Ring (Transparent floor so live Robot Race backdrop stays clean)
  const floorGroup = new THREE.Group();
  floorGroup.position.y = -0.82;
  rig.add(floorGroup);

  const outerRing = new THREE.Mesh(
    new THREE.RingGeometry(2.38, 2.43, 72),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, side: THREE.DoubleSide })
  );
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.008;
  floorGroup.add(outerRing);

  const vehicleSlot = new THREE.Group();
  rig.add(vehicleSlot);

  let wheels = [];
  let lidarSpinner = null;

  function buildStudioVehicle() {
    const car = new THREE.Group();
    wheels = [];

    // Grounded Motorsport Palette: Matte Ceramic White + Classic Deep Navy + Brushed Aluminum
    const ceramicWhite = new THREE.MeshPhysicalMaterial({
      color: 0xf1f3f5,
      metalness: 0.15,
      roughness: 0.26,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15
    });

    const deepNavy = new THREE.MeshPhysicalMaterial({
      color: 0x1b365d,
      metalness: 0.42,
      roughness: 0.28,
      clearcoat: 0.85
    });

    const matteCarbon = new THREE.MeshStandardMaterial({
      color: 0x1b1e23,
      metalness: 0.35,
      roughness: 0.62
    });

    const brushedAlloy = new THREE.MeshStandardMaterial({
      color: 0xb8c0ca,
      metalness: 0.82,
      roughness: 0.28
    });

    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: 0x11151b,
      metalness: 0.1,
      roughness: 0.08,
      transparent: true,
      opacity: 0.9
    });

    const warmHeadlight = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const tailLight = new THREE.MeshBasicMaterial({ color: 0xd9383a });

    // Lower Splitter & Floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.2, 1.66), matteCarbon);
    floor.position.y = -0.36;
    car.add(floor);

    // Main Body Shell
    const bodyMain = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.4, 1.56), ceramicWhite);
    bodyMain.position.set(0, -0.07, 0);
    car.add(bodyMain);

    // Side Accent Stripe (Classic Hongik Navy)
    const sideAccent = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.58), deepNavy);
    sideAccent.position.set(-0.08, -0.13, 0);
    car.add(sideAccent);

    // Front Aero Hood
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.25, 1.48), ceramicWhite);
    nose.position.set(1.22, -0.06, 0);
    nose.rotation.z = -0.16;
    car.add(nose);

    // Rear Deck
    const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.34, 1.5), deepNavy);
    rearDeck.position.set(-1.14, 0.04, 0);
    car.add(rearDeck);

    // Cabin Canopy
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.4, 1.24), smokedGlass);
    canopy.position.set(-0.08, 0.32, 0);
    car.add(canopy);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.06, 1.18), ceramicWhite);
    roof.position.set(-0.14, 0.54, 0);
    car.add(roof);

    // Rear Wing
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 1.58), matteCarbon);
    wing.position.set(-1.62, 0.46, 0);
    wing.rotation.z = 0.13;
    car.add(wing);

    [-0.56, 0.56].forEach(z => {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.05), brushedAlloy);
      pylon.position.set(-1.54, 0.27, z);
      car.add(pylon);
    });

    // Crisp White Headlights & Red Taillight Bar
    const frontLight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.055, 1.36), warmHeadlight);
    frontLight.position.set(1.78, -0.1, 0);
    car.add(frontLight);

    const rearLight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.055, 1.36), tailLight);
    rearLight.position.set(-1.69, 0.05, 0);
    car.add(rearLight);

    // Roof Autonomous Sensor Mount + LiDAR + Dual RTK-GPS
    const rack = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.07, 0.72), matteCarbon);
    rack.position.set(-0.08, 0.61, 0);
    car.add(rack);

    lidarSpinner = new THREE.Group();
    lidarSpinner.position.set(-0.04, 0.74, 0);
    const lidarShell = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 0.17, 28), matteCarbon);
    const lidarBand = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.045, 28), brushedAlloy);
    lidarSpinner.add(lidarShell, lidarBand);
    car.add(lidarSpinner);

    [-0.28, 0.28].forEach(z => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.22, 10), brushedAlloy);
      pole.position.set(-0.34, 0.74, z);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.032, 16), ceramicWhite);
      disc.position.set(-0.34, 0.86, z);
      car.add(pole, disc);
    });

    // 4 Motorsport Wheels
    const wheelCoords = [
      [1.06, -0.44, 0.86],
      [1.06, -0.44, -0.86],
      [-1.08, -0.44, 0.86],
      [-1.08, -0.44, -0.86]
    ];

    const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.28, 28);
    tireGeo.rotateX(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.29, 18);
    rimGeo.rotateX(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.85, metalness: 0.08 });

    wheelCoords.forEach(([x, y, z]) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(x, y, z);
      wGroup.add(new THREE.Mesh(tireGeo, tireMat), new THREE.Mesh(rimGeo, brushedAlloy));
      car.add(wGroup);
      wheels.push(wGroup);
    });

    return car;
  }

  function mountVehicleObject(obj, label) {
    while (vehicleSlot.children.length) vehicleSlot.remove(vehicleSlot.children[0]);

    const box = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    obj.scale.setScalar(3.75 / maxDim);

    const scaledBox = new THREE.Box3().setFromObject(obj);
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    obj.position.x -= center.x;
    obj.position.z -= center.z;
    obj.position.y -= scaledBox.min.y + 0.81;

    vehicleSlot.add(obj);
    if (statusLabel && label) statusLabel.textContent = label;
  }

  vehicleSlot.add(buildStudioVehicle());

  const gltfLoader = new GLTFLoader();
  const slideEl = canvas.closest(".hero-slide");
  let customLoadStarted = false;

  function loadCustomModel() {
    if (customLoadStarted) return;
    customLoadStarted = true;
    if (statusLabel) statusLabel.textContent = "ROMOMO CAD 로딩 중...";
    gltfLoader.load(
      CUSTOM_MODEL_PATH,
      gltf => {
        wheels = [];
        lidarSpinner = null;
        mountVehicleObject(gltf.scene, "Autonomous Racing 1/2 Platform (3D CAD)");
      },
      xhr => {
        if (statusLabel && xhr.total) {
          const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
          statusLabel.textContent = `1/2 Platform CAD 로딩 중... ${pct}%`;
        }
      },
      () => {
        if (statusLabel) statusLabel.textContent = "Autonomous Racing 1/2 Platform (3D CAD)";
      }
    );
  }

  if (slideEl) {
    const obs = new MutationObserver(() => {
      if (slideEl.classList.contains("is-active")) {
        loadCustomModel();
        obs.disconnect();
      }
    });
    obs.observe(slideEl, { attributes: true, attributeFilter: ["class"] });
  }
  setTimeout(loadCustomModel, 2500);

  function handleLocalFile(file) {
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    const url = URL.createObjectURL(file);
    const cleanup = () => URL.revokeObjectURL(url);

    if (ext === "glb" || ext === "gltf") {
      gltfLoader.load(url, gltf => {
        wheels = [];
        lidarSpinner = null;
        mountVehicleObject(gltf.scene, file.name);
        cleanup();
      }, undefined, cleanup);
    } else if (ext === "obj") {
      new OBJLoader().load(url, obj => {
        obj.traverse(c => {
          if (c.isMesh && !c.material) {
            c.material = new THREE.MeshPhysicalMaterial({ color: 0xe5e7eb, metalness: 0.3, roughness: 0.3 });
          }
        });
        wheels = [];
        lidarSpinner = null;
        mountVehicleObject(obj, file.name);
        cleanup();
      }, undefined, cleanup);
    } else if (ext === "stl") {
      new STLLoader().load(url, geo => {
        geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xdbe2ea, metalness: 0.35, roughness: 0.28, clearcoat: 0.7 }));
        wheels = [];
        lidarSpinner = null;
        mountVehicleObject(mesh, file.name);
        cleanup();
      }, undefined, cleanup);
    } else {
      cleanup();
    }
  }

  if (loadModelBtn && modelInput) {
    loadModelBtn.addEventListener("click", () => modelInput.click());
    modelInput.addEventListener("change", e => handleLocalFile(e.target.files[0]));
  }

  let pointerX = 0;
  let pointerY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let yaw = -0.62;

  if (resetViewBtn) {
    resetViewBtn.addEventListener("click", () => { yaw = -0.62; });
  }

  canvas.addEventListener("pointerdown", e => {
    isDragging = true;
    dragStartX = e.clientX;
  });

  window.addEventListener("pointermove", e => {
    const rect = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    if (isDragging) {
      yaw += (e.clientX - dragStartX) * 0.008;
      dragStartX = e.clientX;
    }
  });

  window.addEventListener("pointerup", () => { isDragging = false; });

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth || 1280;
    const h = parent.clientHeight || 540;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    // Position the vehicle cleanly in the right half of the full-bleed banner
    if (w >= 960) {
      rig.position.set(1.75, -0.08, 0);
      rig.scale.setScalar(1.0);
    } else if (w >= 640) {
      rig.position.set(0.9, -0.2, 0);
      rig.scale.setScalar(0.8);
    } else {
      rig.position.set(0.25, -0.45, 0);
      rig.scale.setScalar(0.66);
    }
  }

  window.addEventListener("resize", resize);
  resize();

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const isSlideVisible = !slideEl || slideEl.classList.contains("is-active");
    if (document.hidden || !isSlideVisible) {
      clock.getDelta();
      return;
    }
    const dt = Math.min(clock.getDelta(), 0.05);

    if (!isDragging) yaw += dt * 0.14;
    rig.rotation.y += (yaw + pointerX * 0.2 - rig.rotation.y) * 0.07;
    rig.rotation.x += (0.04 + pointerY * 0.05 - rig.rotation.x) * 0.06;

    wheels.forEach(w => { w.rotation.z -= dt * 1.8; });
    if (lidarSpinner) lidarSpinner.rotation.y += dt * 3.0;

    renderer.render(scene, camera);
  }

  animate();
}
