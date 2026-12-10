/* Interactive 3D viewer for STL files. Any element with data-stl="path/to/file.stl" becomes a viewer.
   three.js loads from a CDN only when a viewer scrolls into view. Drag to rotate, scroll/pinch to zoom,
   right-drag (or two fingers) to pan. */
import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function initViewer(box) {
  const stage = box.querySelector('.v3d-stage');
  const status = box.querySelector('.v3d-status');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 10000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a2d63, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(1, 1.4, 1.2); camera.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(css('--accent') || '#ff7fe8'), 1.4); rim.position.set(-1.2, 0.4, -1); camera.add(rim);
  scene.add(camera);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.autoRotate = true; controls.autoRotateSpeed = 1.2;
  const stopSpin = () => { controls.autoRotate = false; box.querySelector('[data-act=spin]')?.setAttribute('aria-pressed', 'false'); };
  renderer.domElement.addEventListener('pointerdown', stopSpin);
  renderer.domElement.addEventListener('wheel', stopSpin, { passive: true });

  let mesh, home = null;
  const material = new THREE.MeshStandardMaterial({ color: 0xd9d4e8, metalness: 0.35, roughness: 0.45 });
  const edgesMat = new THREE.LineBasicMaterial({ color: 0x231b3b, transparent: true, opacity: 0.35 });
  let edges = null;

  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage); resize();

  const frame = () => {
    const sphere = mesh.geometry.boundingSphere;
    const dist = sphere.radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 0.8;
    camera.position.set(dist * 0.75, dist * 0.45, dist * 0.6);
    camera.near = dist / 100; camera.far = dist * 100; camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0); controls.update();
    home = camera.position.clone();
  };

  new STLLoader().load(box.dataset.stl, (geo) => {
    geo.computeVertexNormals(); geo.center(); geo.computeBoundingSphere();
    mesh = new THREE.Mesh(geo, material);
    mesh.rotation.x = -Math.PI / 2;   /* CAD files are usually Z-up; three.js is Y-up */
    scene.add(mesh);
    frame();
    status.remove();
    box.classList.add('ready');
  }, (e) => {
    if (e.lengthComputable) status.textContent = `Loading model… ${Math.round(e.loaded / e.total * 100)}%`;
  }, () => { status.textContent = 'The 3D model could not be loaded.'; });

  box.querySelector('.v3d-tools').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || !mesh) return;
    const act = b.dataset.act;
    if (act === 'reset') { camera.position.copy(home); controls.target.set(0, 0, 0); controls.update(); }
    if (act === 'spin') { controls.autoRotate = !controls.autoRotate; b.setAttribute('aria-pressed', controls.autoRotate); }
    if (act === 'edges') {
      if (!edges) { edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 25), edgesMat); mesh.add(edges); }
      else edges.visible = !edges.visible;
      b.setAttribute('aria-pressed', edges.visible);
    }
    if (act === 'full') {
      if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen?.();
    }
  });

  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(box);
  renderer.setAnimationLoop(() => { if (!visible) return; controls.update(); renderer.render(scene, camera); });
}

const boxes = document.querySelectorAll('[data-stl]');
const io = new IntersectionObserver((entries) => entries.forEach(en => {
  if (en.isIntersecting) { io.unobserve(en.target); initViewer(en.target); }
}), { rootMargin: '200px' });
boxes.forEach(b => io.observe(b));
