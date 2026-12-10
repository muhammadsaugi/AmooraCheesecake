import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// Convert a grayscale height/bump canvas into a true tangent-space Normal Map
function createNormalMapFromCanvas(heightCanvas, strength = 2.5) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext("2d");
  const src = srcCtx.getImageData(0, 0, w, h).data;

  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = w;
  normalCanvas.height = h;
  const dstCtx = normalCanvas.getContext("2d");
  const dst = dstCtx.createImageData(w, h);

  const sample = (x, y) => {
    const cx = (x + w) % w;
    const cy = (y + h) % h;
    return src[(cy * w + cx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (sample(x + 1, y) - sample(x - 1, y)) * strength;
      const dy = (sample(x, y + 1) - sample(x, y - 1)) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1.0;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
      const idx = (y * w + x) * 4;
      dst.data[idx] = ((nx / len) * 0.5 + 0.5) * 255;
      dst.data[idx + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      dst.data[idx + 2] = ((nz / len) * 0.5 + 0.5) * 255;
      dst.data[idx + 3] = 255;
    }
  }
  dstCtx.putImageData(dst, 0, 0);
  return new THREE.CanvasTexture(normalCanvas);
}

// Warm food-photography studio environment (eliminates cold grey plastic reflections)
function createWarmStudioEnv(renderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x1b0e08);

  const softboxMat1 = new THREE.MeshBasicMaterial({ color: 0xffe4c4 });
  const softbox1 = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), softboxMat1);
  softbox1.position.set(4, 6, 4);
  softbox1.lookAt(0, 0, 0);
  envScene.add(softbox1);

  const softboxMat2 = new THREE.MeshBasicMaterial({ color: 0xd99b66 });
  const softbox2 = new THREE.Mesh(new THREE.PlaneGeometry(7, 4), softboxMat2);
  softbox2.position.set(-5, 3, -3);
  softbox2.lookAt(0, 0, 0);
  envScene.add(softbox2);

  const warmFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: 0x3b1f12 })
  );
  warmFloor.rotation.x = -Math.PI / 2;
  warmFloor.position.y = -4;
  envScene.add(warmFloor);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(envScene, 0.06).texture;
  pmrem.dispose();
  return envTex;
}

// Creamy, porous baked cheesecake PBR textures
function createCheeseTextures(size = 512) {
  const colorCanvas = document.createElement("canvas");
  const heightCanvas = document.createElement("canvas");
  colorCanvas.width = heightCanvas.width = size;
  colorCanvas.height = heightCanvas.height = size;

  const cCtx = colorCanvas.getContext("2d");
  const hCtx = heightCanvas.getContext("2d");

  const grad = cCtx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, "#E5BC6E");
  grad.addColorStop(0.18, "#F8E19C");
  grad.addColorStop(0.85, "#F3D689");
  grad.addColorStop(1, "#E5C170");
  cCtx.fillStyle = grad;
  cCtx.fillRect(0, 0, size, size);

  hCtx.fillStyle = "#808080";
  hCtx.fillRect(0, 0, size, size);

  // Organic creamy pores & soft baked crumb
  for (let i = 0; i < 18000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = Math.random() * 2.6 + 0.5;
    const dark = Math.random() > 0.48;

    cCtx.globalAlpha = Math.random() * 0.16 + 0.04;
    cCtx.fillStyle = dark ? "#D1A352" : "#FFF5D4";
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    hCtx.globalAlpha = Math.random() * 0.45 + 0.1;
    hCtx.fillStyle = dark ? "#383838" : "#DCDCDC";
    hCtx.beginPath();
    hCtx.arc(x, y, r * 0.9, 0, Math.PI * 2);
    hCtx.fill();
  }

  // Soft fork/knife cut ridges
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 18 + Math.random() * 55;
    cCtx.globalAlpha = 0.08;
    cCtx.strokeStyle = "#FFF8E1";
    cCtx.lineWidth = 1.6;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + len, y + (Math.random() - 0.5) * 6);
    cCtx.stroke();

    hCtx.globalAlpha = 0.2;
    hCtx.strokeStyle = "#B8B8B8";
    hCtx.lineWidth = 1.5;
    hCtx.beginPath();
    hCtx.moveTo(x, y);
    hCtx.lineTo(x + len, y + (Math.random() - 0.5) * 6);
    hCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const normalMap = createNormalMapFromCanvas(heightCanvas, 2.2);
  return { map, normalMap };
}

// Rich melted dark chocolate ganache & velvety cocoa textures
function createGanacheTextures(size = 512) {
  const colorCanvas = document.createElement("canvas");
  const heightCanvas = document.createElement("canvas");
  colorCanvas.width = heightCanvas.width = size;
  colorCanvas.height = heightCanvas.height = size;

  const cCtx = colorCanvas.getContext("2d");
  const hCtx = heightCanvas.getContext("2d");

  cCtx.fillStyle = "#421D0F";
  cCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = "#808080";
  hCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 16000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = Math.random() * 1.9 + 0.3;
    const light = Math.random() > 0.5;
    cCtx.globalAlpha = Math.random() * 0.18 + 0.03;
    cCtx.fillStyle = light ? "#612E1A" : "#281007";
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    hCtx.globalAlpha = Math.random() * 0.35 + 0.06;
    hCtx.fillStyle = light ? "#C2C2C2" : "#444444";
    hCtx.beginPath();
    hCtx.arc(x, y, r, 0, Math.PI * 2);
    hCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const normalMap = createNormalMapFromCanvas(heightCanvas, 1.5);
  return { map, normalMap };
}

// Sculpted pillowy cheese block (slightly bulging, soft corners, organic edges)
function makePillowyCheeseGeo(w, h, d, segW, segH, segD) {
  const geo = new THREE.BoxGeometry(w, h, d, segW, segH, segD);
  const pos = geo.attributes.position;
  const r = 0.075;
  const hw = w / 2 - r;
  const hh = h / 2 - r;
  const hd = d / 2 - r;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const cx = Math.max(-hw, Math.min(hw, x));
    const cy = Math.max(-hh, Math.min(hh, y));
    const cz = Math.max(-hd, Math.min(hd, z));
    const dx = x - cx;
    const dy = y - cy;
    const dz = z - cz;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist > 0.0001) {
      x = cx + (dx / dist) * r;
      y = cy + (dy / dist) * r;
      z = cz + (dz / dist) * r;
    }

    // Gentle pillowy belly in the vertical middle (like soft baked cheesecake)
    const yNorm = y / (h / 2);
    const belly = (1 - yNorm * yNorm) * 0.045;
    x *= 1 + belly;
    z *= 1 + belly;

    // Subtle organic hand-cut waviness
    const n =
      Math.sin(x * 4.2 + z * 3.1) * 0.015 +
      Math.cos(z * 5.8 - y * 4.7) * 0.012;
    pos.setXYZ(i, x + n, y + n * 0.3, z + n);
  }
  geo.computeVertexNormals();
  return geo;
}

export default function Cheesecake3D({ className = "" }) {
  const mountRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();

    // Elevated 3/4 food-photography angle so top cocoa + side layers + lava drips are all visible
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(1.75, 2.55, 4.65);
    camera.lookAt(0, -0.02, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const envTexture = createWarmStudioEnv(renderer);
    scene.environment = envTexture;
    scene.environmentIntensity = 0.75;

    // Warm golden lighting
    const ambientLight = new THREE.AmbientLight(0xffe6c7, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d8, 2.2);
    keyLight.position.set(4.0, 6.2, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 5;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdfb78c, 1.5);
    rimLight.position.set(-4.5, 3.2, -3.5);
    scene.add(rimLight);

    const cheeseTex = createCheeseTextures(512);
    const ganacheTex = createGanacheTextures(512);

    const cakeGroup = new THREE.Group();
    cakeGroup.rotation.y = -0.22;
    scene.add(cakeGroup);

    // 1. Matte Rustic Stoneware Ceramic Plate
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0x2c1d16,
      roughness: 0.78,
      metalness: 0.06,
      normalMap: ganacheTex.normalMap,
      normalScale: new THREE.Vector2(0.25, 0.25),
    });

    const plateProfile = [
      new THREE.Vector2(0, -0.66),
      new THREE.Vector2(1.48, -0.66),
      new THREE.Vector2(1.98, -0.57),
      new THREE.Vector2(2.14, -0.43),
      new THREE.Vector2(2.18, -0.41),
      new THREE.Vector2(2.12, -0.47),
      new THREE.Vector2(1.48, -0.6),
      new THREE.Vector2(0, -0.6),
    ];
    const plateMesh = new THREE.Mesh(
      new THREE.LatheGeometry(plateProfile, 72),
      plateMat
    );
    plateMesh.receiveShadow = true;
    plateMesh.castShadow = true;
    cakeGroup.add(plateMesh);

    // 2. Layer 1: Soft Pillowy Baked Cream Cheesecake
    const cheeseGeo = makePillowyCheeseGeo(2.36, 0.86, 1.76, 40, 20, 40);
    const cheeseMat = new THREE.MeshStandardMaterial({
      map: cheeseTex.map,
      normalMap: cheeseTex.normalMap,
      normalScale: new THREE.Vector2(0.65, 0.65),
      roughness: 0.72,
      metalness: 0.0,
    });
    const cheeseMesh = new THREE.Mesh(cheeseGeo, cheeseMat);
    cheeseMesh.position.y = -0.17;
    cheeseMesh.castShadow = true;
    cheeseMesh.receiveShadow = true;
    cakeGroup.add(cheeseMesh);

    // 3. Layer 2: Glossy Melted Chocolava Ganache Cap + Organic Flowing Lava Drips
    const ganacheMat = new THREE.MeshPhysicalMaterial({
      color: 0x451f10,
      map: ganacheTex.map,
      normalMap: ganacheTex.normalMap,
      normalScale: new THREE.Vector2(0.2, 0.2),
      roughness: 0.2,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const ganacheGeo = makePillowyCheeseGeo(2.44, 0.34, 1.84, 48, 14, 48);
    const gPos = ganacheGeo.attributes.position;
    for (let i = 0; i < gPos.count; i++) {
      const x = gPos.getX(i);
      const y = gPos.getY(i);
      const z = gPos.getZ(i);
      if (y < 0.04) {
        const edgeX = Math.abs(x) / 1.22;
        const edgeZ = Math.abs(z) / 0.92;
        const edge = Math.max(edgeX, edgeZ);
        const meltWave =
          (Math.sin(x * 4.8 + z * 2.1) * 0.08 +
            Math.cos(z * 6.2 - x * 3.1) * 0.065 +
            Math.sin(x * 9.5 + z * 7.2) * 0.025) *
          Math.pow(edge, 1.2);
        gPos.setY(i, y - Math.max(0, meltWave + 0.025 * edge));
      }
    }
    ganacheGeo.computeVertexNormals();

    const ganacheCap = new THREE.Mesh(ganacheGeo, ganacheMat);
    ganacheCap.position.y = 0.36;
    ganacheCap.castShadow = true;
    ganacheCap.receiveShadow = true;
    cakeGroup.add(ganacheCap);

    // Organic sculpted chocolava drips (tapered, natural lava tongues hugging the cake sides)
    const lavaTongues = [
      { pts: [[-0.65, 0.26, 0.92], [-0.67, 0.02, 0.95], [-0.64, -0.24, 0.93]], r: 0.09 },
      { pts: [[0.18, 0.28, 0.92], [0.21, -0.05, 0.96], [0.23, -0.42, 0.94]], r: 0.105 },
      { pts: [[0.82, 0.25, 0.91], [0.80, 0.04, 0.94], [0.78, -0.16, 0.92]], r: 0.08 },
      { pts: [[1.22, 0.26, 0.32], [1.26, -0.04, 0.34], [1.23, -0.36, 0.33]], r: 0.095 },
      { pts: [[1.21, 0.25, -0.45], [1.24, 0.01, -0.43], [1.22, -0.2, -0.44]], r: 0.08 },
      { pts: [[-1.22, 0.26, 0.25], [-1.25, -0.02, 0.27], [-1.23, -0.3, 0.26]], r: 0.09 },
      { pts: [[-0.25, 0.27, -0.92], [-0.23, -0.03, -0.95], [-0.26, -0.32, -0.93]], r: 0.095 },
    ];

    const animatedDrips = [];
    lavaTongues.forEach((tongue, idx) => {
      const curve = new THREE.CatmullRomCurve3(
        tongue.pts.map((p) => new THREE.Vector3(...p))
      );
      const tubeGeo = new THREE.TubeGeometry(curve, 18, tongue.r, 14, false);
      const dripMesh = new THREE.Mesh(tubeGeo, ganacheMat);
      dripMesh.castShadow = true;
      cakeGroup.add(dripMesh);

      const endPt = tongue.pts[tongue.pts.length - 1];
      const tipDrop = new THREE.Mesh(
        new THREE.SphereGeometry(tongue.r * 1.06, 16, 16),
        ganacheMat
      );
      tipDrop.scale.set(1, 1.22, 0.88);
      tipDrop.position.set(endPt[0], endPt[1], endPt[2]);
      tipDrop.castShadow = true;
      cakeGroup.add(tipDrop);
      animatedDrips.push({ tipDrop, baseY: endPt[1], phase: idx * 0.9 });
    });

    // Glossy melted chocolate puddle pooling slightly onto the plate at the front
    const puddleGeo = new THREE.CylinderGeometry(0.46, 0.52, 0.024, 32);
    const puddleMesh = new THREE.Mesh(puddleGeo, ganacheMat);
    puddleMesh.position.set(0.24, -0.59, 0.98);
    puddleMesh.scale.set(1.35, 1, 0.85);
    puddleMesh.receiveShadow = true;
    cakeGroup.add(puddleMesh);

    // 4. Velvety Cocoa Powder Dusting on Top
    const cocoaGeo = makePillowyCheeseGeo(2.26, 0.04, 1.66, 28, 4, 28);
    const cocoaMat = new THREE.MeshStandardMaterial({
      color: 0x522615,
      map: ganacheTex.map,
      normalMap: ganacheTex.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.95,
      metalness: 0.0,
    });
    const cocoaTop = new THREE.Mesh(cocoaGeo, cocoaMat);
    cocoaTop.position.y = 0.53;
    cocoaTop.receiveShadow = true;
    cakeGroup.add(cocoaTop);

    // 5. Coarse Cocoa Crumbs & Chocolate Flakes on Top + Plate
    const flakeMat = new THREE.MeshStandardMaterial({
      color: 0x3b190c,
      roughness: 0.7,
      metalness: 0.02,
    });
    const flakeGeo = new THREE.IcosahedronGeometry(0.032, 0);
    for (let i = 0; i < 160; i++) {
      const flake = new THREE.Mesh(flakeGeo, flakeMat);
      flake.position.set(
        (Math.random() - 0.5) * 2.02,
        0.55 + Math.random() * 0.018,
        (Math.random() - 0.5) * 1.44
      );
      flake.scale.set(
        0.5 + Math.random() * 1.4,
        0.25 + Math.random() * 0.45,
        0.5 + Math.random() * 1.3
      );
      flake.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      cakeGroup.add(flake);
    }

    // Scattered crumbs & dark chocolate chunks on the plate
    for (let i = 0; i < 24; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 1.28 + Math.random() * 0.45;
      const crumb = new THREE.Mesh(flakeGeo, flakeMat);
      crumb.position.set(Math.cos(angle) * dist, -0.585, Math.sin(angle) * dist);
      crumb.scale.setScalar(0.45 + Math.random() * 0.85);
      crumb.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      cakeGroup.add(crumb);
    }

    // 6. Artisan Bronze Tasting Fork resting on the plate
    const forkGroup = new THREE.Group();
    const forkMat = new THREE.MeshStandardMaterial({
      color: 0x875c3c,
      roughness: 0.34,
      metalness: 0.8,
    });
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.016, 1.15, 12),
      forkMat
    );
    handle.rotation.z = Math.PI / 2;
    forkGroup.add(handle);

    const neck = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.015, 0.14),
      forkMat
    );
    neck.position.set(0.62, 0, 0);
    forkGroup.add(neck);

    for (let t = -1; t <= 1; t++) {
      const tine = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.012, 0.022),
        forkMat
      );
      tine.position.set(0.82, 0, t * 0.048);
      forkGroup.add(tine);
    }
    forkGroup.position.set(0.25, -0.56, 1.36);
    forkGroup.rotation.y = 0.24;
    forkGroup.rotation.z = -0.03;
    cakeGroup.add(forkGroup);

    // Interactive Drag & Mouse Tilt
    let pointerDown = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.22;
    let targetRotX = 0.0;
    let mouseX = 0;
    let mouseY = 0;

    const onPointerDown = (e) => {
      pointerDown = true;
      setIsDragging(true);
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (pointerDown) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.01;
        targetRotX = Math.max(-0.25, Math.min(0.42, targetRotX + dy * 0.006));
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerUp = () => {
      pointerDown = false;
      setIsDragging(false);
    };

    const domElem = renderer.domElement;
    domElem.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!pointerDown) {
        targetRotY += 0.0024;
      }

      const scrollFactor = Math.min(window.scrollY / 900, 1);

      cakeGroup.rotation.y +=
        (targetRotY + mouseX * 0.14 - cakeGroup.rotation.y) * 0.05;
      cakeGroup.rotation.x +=
        (targetRotX + mouseY * 0.08 + scrollFactor * 0.15 - cakeGroup.rotation.x) *
        0.05;
      cakeGroup.position.y = Math.sin(t * 1.1) * 0.035;

      // Subtle living chocolava drip pulse
      animatedDrips.forEach((d) => {
        d.tipDrop.position.y = d.baseY - Math.abs(Math.sin(t * 0.9 + d.phase)) * 0.018;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      domElem.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      if (container.contains(domElem)) {
        container.removeChild(domElem);
      }
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative select-none ${className}`}>
      <div
        ref={mountRef}
        className={`h-full w-full ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        title="Geser untuk memutar 3D Amoora Cheesecake"
      />
    </div>
  );
}
