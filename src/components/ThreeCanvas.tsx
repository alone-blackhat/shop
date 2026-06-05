import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ThreeCanvasProps {
  key?: string | number;
  modelType: "oculus" | "footwear" | "audio" | "chronos" | "vehicle" | "apparel" | "facewash" | "scope";
  colorHex?: string;
  isAutoRotating?: boolean;
}

export default function ThreeCanvas({
  modelType,
  colorHex = "#06b6d4",
  isAutoRotating = true,
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const [isRotating, setIsRotating] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Initial Dimensions
    const width = containerRef.current.clientWidth || 400;
    const height = containerRef.current.clientHeight || 400;

    // 2. Create Scene, Camera & WebGL Renderer
    const scene = new THREE.Scene();
    
    // Transparent or dark background support (makes it blend with gradient containers)
    scene.fog = new THREE.FogExp2("#090d16", 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const group = new THREE.Group();
    scene.add(group);

    // 3. Setup Beautiful Cinematic Spotlighting
    const ambientLight = new THREE.AmbientLight("#1e293b", 1.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight("#ffffff", 3.0);
    mainLight.position.set(5, 8, 5);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const accentLight1 = new THREE.PointLight(colorHex, 4.0, 15);
    accentLight1.position.set(-4, -2, 2);
    scene.add(accentLight1);

    const accentLight2 = new THREE.PointLight("#6366f1", 4.0, 15);
    accentLight2.position.set(2, 4, -2);
    scene.add(accentLight2);

    // 4. Build Custom Pure-Geometries representing each product category
    const activeColor = new THREE.Color(colorHex);
    let mainMesh: THREE.Object3D;
    let extraVisualizerMesh: THREE.Object3D | null = null;
    let particleSystem: THREE.Points | null = null;

    // Setup global particle system for and atmospheric ambiance
    const pCount = 80;
    const pGeometry = new THREE.BufferGeometry();
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 8;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    pGeometry.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMaterial = new THREE.PointsMaterial({
      color: activeColor,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    particleSystem = new THREE.Points(pGeometry, pMaterial);
    group.add(particleSystem);

    switch (modelType) {
      case "oculus": {
        // Aether Oculus V1 Spatial Visor Mesh
        const visorGeometry = new THREE.TorusGeometry(1.6, 0.45, 16, 100);
        const visorMaterial = new THREE.MeshStandardMaterial({
          color: "#0f172a",
          roughness: 0.1,
          metalness: 0.9,
          wireframe: false,
        });
        const visor = new THREE.Mesh(visorGeometry, visorMaterial);
        visor.scale.set(1, 0.7, 0.7);
        group.add(visor);

        // Neon Glow Ocular Lens overlay
        const glassGeometry = new THREE.SphereGeometry(1.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
        const glassMaterial = new THREE.MeshPhysicalMaterial({
          color: activeColor,
          transparent: true,
          opacity: 0.65,
          roughness: 0.0,
          metalness: 0.1,
          transmission: 0.9,
          ior: 1.5,
          side: THREE.DoubleSide
        });
        const lens = new THREE.Mesh(glassGeometry, glassMaterial);
        lens.rotation.x = Math.PI / 2;
        lens.scale.set(1.02, 0.4, 0.65);
        lens.position.z = 0.2;
        group.add(lens);

        // Hovering data circle overlay
        const ringGeo = new THREE.RingGeometry(1.8, 1.83, 32);
        const ringMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
        const dataRing = new THREE.Mesh(ringGeo, ringMat);
        dataRing.position.z = 0.5;
        group.add(dataRing);

        mainMesh = visor;
        extraVisualizerMesh = dataRing;
        break;
      }
      
      case "footwear": {
        // Aether Kinetic Volt Biomechanical Sneaker wedge proxy
        const shoeGroup = new THREE.Group();

        // 1. Sole / Carbon balance plate
        const soleGeo = new THREE.BoxGeometry(2.8, 0.25, 1.2);
        const soleMat = new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.3, metalness: 0.7 });
        const sole = new THREE.Mesh(soleGeo, soleMat);
        sole.position.y = -0.6;
        shoeGroup.add(sole);

        // 2. Collar Cylinder
        const collarGeo = new THREE.CylinderGeometry(0.5, 0.55, 1.0, 16);
        const upperMat = new THREE.MeshStandardMaterial({
          color: activeColor,
          roughness: 0.5,
          metalness: 0.1,
          wireframe: true
        });
        const collar = new THREE.Mesh(collarGeo, upperMat);
        collar.position.set(-0.5, 0.1, 0);
        collar.rotation.z = -Math.PI / 6;
        shoeGroup.add(collar);

        // 3. Body Mesh (Tapered dynamic mesh box)
        const bodyGeo = new THREE.BoxGeometry(1.9, 0.8, 1.1);
        const body = new THREE.Mesh(bodyGeo, upperMat);
        body.position.set(0.2, -0.2, 0);
        shoeGroup.add(body);

        // 4. Neon propulsion shock-absorbers (Torus pods)
        const podGeo = new THREE.TorusGeometry(0.2, 0.08, 8, 16);
        const podMat = new THREE.MeshBasicMaterial({ color: "#ffffff", wireframe: false });
        const pod1 = new THREE.Mesh(podGeo, podMat);
        pod1.position.set(-0.8, -0.45, 0.5);
        const pod2 = pod1.clone();
        pod2.position.z = -0.5;
        shoeGroup.add(pod1);
        shoeGroup.add(pod2);

        group.add(shoeGroup);
        mainMesh = shoeGroup;
        break;
      }

      case "audio": {
        // Soundwave headphones structures
        const auxGroup = new THREE.Group();

        // Standard circular Headband bar
        const bandGeo = new THREE.TorusGeometry(1.6, 0.1, 16, 60, Math.PI);
        const bandMat = new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.1, metalness: 0.8 });
        const headband = new THREE.Mesh(bandGeo, bandMat);
        headband.position.y = 0.5;
        auxGroup.add(headband);

        // Dual large earcups
        const cupGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.45, 32);
        const cupMat = new THREE.MeshStandardMaterial({
          color: "#0f172a",
          roughness: 0.2,
          metalness: 0.9,
        });
        const outerGlowMat = new THREE.MeshBasicMaterial({ color: colorHex, wireframe: true, transparent: true, opacity: 0.3 });

        const cupLeft = new THREE.Mesh(cupGeo, cupMat);
        cupLeft.rotation.z = Math.PI / 2;
        cupLeft.position.set(-1.6, 0.4, 0);
        auxGroup.add(cupLeft);

        const cupRight = cupLeft.clone();
        cupRight.position.x = 1.6;
        auxGroup.add(cupRight);

        // Ambient cyber sound ring
        const waveGeo = new THREE.RingGeometry(1.65, 1.7, 32);
        const waveMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
        const audioWave = new THREE.Mesh(waveGeo, waveMat);
        audioWave.rotation.x = Math.PI / 2;
        audioWave.position.y = 0.4;
        auxGroup.add(audioWave);

        group.add(auxGroup);
        mainMesh = auxGroup;
        extraVisualizerMesh = audioWave;
        break;
      }

      case "chronos": {
        // Chronos titanium circular body dial
        const watchGroup = new THREE.Group();

        const dialGeo = new THREE.CylinderGeometry(1.5, 1.5, 0.35, 48);
        const caseMat = new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.15, metalness: 0.9 });
        const mainDial = new THREE.Mesh(dialGeo, caseMat);
        mainDial.rotation.x = Math.PI / 2.2;
        watchGroup.add(mainDial);

        // Core display layer
        const screenGeo = new THREE.CylinderGeometry(1.35, 1.35, 0.05, 32);
        const screenMat = new THREE.MeshStandardMaterial({
          color: activeColor,
          roughness: 0.0,
          metalness: 0.1,
          transparent: true,
          opacity: 0.6
        });
        const watchScreen = new THREE.Mesh(screenGeo, screenMat);
        watchScreen.position.y = 0.18;
        watchScreen.rotation.x = Math.PI / 2.2;
        watchGroup.add(watchScreen);

        // Laser Astro Ring overlay
        const ringsGeo = new THREE.RingGeometry(1.1, 1.15, 32);
        const ringsMat = new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide });
        const ticks = new THREE.Mesh(ringsGeo, ringsMat);
        ticks.position.y = 0.2;
        ticks.rotation.x = Math.PI / 2.2;
        watchGroup.add(ticks);

        group.add(watchGroup);
        mainMesh = watchGroup;
        break;
      }

      case "vehicle": {
        // Concept low-poly wedge cruiser Car-X
        const carGroup = new THREE.Group();

        // Body base wedge
        const bodyGeo = new THREE.ConeGeometry(1.3, 3.2, 5);
        const bodyMat = new THREE.MeshStandardMaterial({
          color: "#0f172a",
          roughness: 0.1,
          metalness: 0.9
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.rotation.z = Math.PI / 2;
        body.rotation.x = Math.PI / 1.5;
        body.scale.set(0.65, 1.0, 0.7);
        carGroup.add(body);

        // Glowing cyan canopy windscreen
        const cropGeo = new THREE.SphereGeometry(0.7, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
        const coreScreen = new THREE.Mesh(cropGeo, new THREE.MeshPhysicalMaterial({
          color: colorHex,
          roughness: 0.0,
          transmission: 0.8,
          transparent: true,
          opacity: 0.7
        }));
        coreScreen.position.set(-0.15, 0.45, 0);
        coreScreen.scale.set(1.5, 0.5, 1);
        carGroup.add(coreScreen);

        // Red continuous laser bar outline for rear taillights
        const tailGeo = new THREE.BoxGeometry(0.1, 0.08, 1.1);
        const tailMat = new THREE.MeshBasicMaterial({ color: "#ef4444" });
        const taillight = new THREE.Mesh(tailGeo, tailMat);
        taillight.position.set(-1.6, 0.0, 0);
        carGroup.add(taillight);

        group.add(carGroup);
        mainMesh = carGroup;
        break;
      }

      case "facewash": {
        // Aether HydroWash Skincare Cylinder Vessel
        const jarGroup = new THREE.Group();

        // 1. Sleek cylindrical wash bottle body
        const bottleGeo = new THREE.CylinderGeometry(1.0, 1.0, 2.6, 32);
        const bottleMat = new THREE.MeshStandardMaterial({
          color: "#0f172a",
          roughness: 0.1,
          metalness: 0.8,
        });
        const bottleShape = new THREE.Mesh(bottleGeo, bottleMat);
        bottleShape.position.y = -0.3;
        jarGroup.add(bottleShape);

        // 2. Translucent outer glowing gel shield (clinical skin hygiene shield simulation)
        const shieldGeo = new THREE.CylinderGeometry(1.12, 1.12, 2.2, 32);
        const shieldMat = new THREE.MeshPhysicalMaterial({
          color: activeColor,
          transparent: true,
          opacity: 0.35,
          roughness: 0.0,
          transmission: 0.8,
          side: THREE.DoubleSide
        });
        const outerShield = new THREE.Mesh(shieldGeo, shieldMat);
        outerShield.position.y = -0.3;
        jarGroup.add(outerShield);

        // 3. Metallic elegant pump neck collar
        const neckGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.4, 16);
        const metallicMat = new THREE.MeshStandardMaterial({
          color: "#ffffff",
          roughness: 0.1,
          metalness: 0.95,
        });
        const neck = new THREE.Mesh(neckGeo, metallicMat);
        neck.position.y = 1.1;
        jarGroup.add(neck);

        // 4. Horizontal nozzle / pump dispenser head
        const pumpGeo = new THREE.BoxGeometry(0.9, 0.3, 0.5);
        const pump = new THREE.Mesh(pumpGeo, metallicMat);
        pump.position.set(0.25, 1.35, 0);
        jarGroup.add(pump);

        // Ambient halo ring under the bottle (signifying cosmetic cleanliness)
        const haloGeo = new THREE.RingGeometry(1.35, 1.4, 32);
        const haloMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.6 });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.rotation.x = Math.PI / 2;
        halo.position.y = -1.6;
        jarGroup.add(halo);

        group.add(jarGroup);
        mainMesh = jarGroup;
        extraVisualizerMesh = halo;
        break;
      }

      case "scope": {
        // Aether LifeScope Diagnostic Scanner device proxy
        const scopeGroup = new THREE.Group();

        // 1. Textured ergonomic diagnostic handle
        const handleGeo = new THREE.CylinderGeometry(0.4, 0.35, 2.0, 16);
        const handleMat = new THREE.MeshStandardMaterial({
          color: "#0f172a",
          roughness: 0.5,
          metalness: 0.6,
        });
        const handle = new THREE.Mesh(handleGeo, handleMat);
        handle.position.y = -0.7;
        scopeGroup.add(handle);

        // 2. High-tech flared scanner head structure
        const headGeo = new THREE.CylinderGeometry(1.2, 0.5, 1.2, 24);
        const headMat = new THREE.MeshStandardMaterial({
          color: "#1e293b",
          roughness: 0.2,
          metalness: 0.8,
        });
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.y = 0.5;
        scopeGroup.add(head);

        // 3. Holographic lens/retina plate at top of scanner frame
        const glassPlateGeo = new THREE.SphereGeometry(1.15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
        const glassPlateMat = new THREE.MeshPhysicalMaterial({
          color: activeColor,
          transparent: true,
          opacity: 0.75,
          roughness: 0.05,
          transmission: 0.9,
          ior: 1.6,
          side: THREE.DoubleSide
        });
        const retinaPlate = new THREE.Mesh(glassPlateGeo, glassPlateMat);
        retinaPlate.position.y = 1.0;
        scopeGroup.add(retinaPlate);

        // 4. Floating diagnostic laser ring tracking around scanner head
        const scannerRingGeo = new THREE.RingGeometry(1.5, 1.55, 32);
        const scannerRingMat = new THREE.MeshBasicMaterial({
          color: "#ffffff",
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8
        });
        const scannerRing = new THREE.Mesh(scannerRingGeo, scannerRingMat);
        scannerRing.rotation.x = Math.PI / 2.2;
        scannerRing.position.y = 0.5;
        scopeGroup.add(scannerRing);

        group.add(scopeGroup);
        mainMesh = scopeGroup;
        extraVisualizerMesh = scannerRing;
        break;
      }

      case "apparel":
      default: {
        // Levitation smart Core sphere representing Lumina Adaptive Parka
        const shellGroup = new THREE.Group();

        // Renders an energetic icosahedron matrix
        const geoCore = new THREE.IcosahedronGeometry(1.4, 2);
        const shellMat = new THREE.MeshStandardMaterial({
          color: activeColor,
          roughness: 0.4,
          metalness: 0.8,
          wireframe: true,
        });
        const shell = new THREE.Mesh(geoCore, shellMat);
        shellGroup.add(shell);

        const innerGeo = new THREE.OctahedronGeometry(0.9, 1);
        const innerMat = new THREE.MeshStandardMaterial({
          color: "#ffffff",
          roughness: 0.1,
          metalness: 0.9,
          wireframe: false,
        });
        const inner = new THREE.Mesh(innerGeo, innerMat);
        shellGroup.add(inner);

        group.add(shellGroup);
        mainMesh = shellGroup;
        break;
      }
    }

    // Adjust global mesh starting position slightly on viewports
    group.position.set(0, 0, 0);

    // 5. Interactive Mouse Coordinates Listeners (Parallax Rotation effect!)
    let targetX = 0;
    let targetY = 0;
    let clickX = 0;
    let clickY = 0;
    let isMouseDown = false;

    const handleMouseMove = (event: MouseEvent) => {
      // Normalize values between -1 and 1
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      if (isMouseDown) {
        // Drag calculations
        targetX += (event.clientX - clickX) * 0.01;
        targetY += (event.clientY - clickY) * 0.01;
        clickX = event.clientX;
        clickY = event.clientY;
      } else {
        // Subtle hover track parallax
        targetX = x * 0.4;
        targetY = y * 0.4;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isMouseDown = true;
      clickX = e.clientX;
      clickY = e.clientY;
      setIsRotating(false);
    };

    const handleMouseUp = () => {
      isMouseDown = false;
      setIsRotating(true);
    };

    const parent = containerRef.current;
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // 6. Handle Container Resize observer securely
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        camera.aspect = newW / newH;
        camera.updateProjectionMatrix();
        renderer.setSize(newW, newH);
      }
    });
    resizeObserver.observe(parent);

    // 7. Core Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Slow dynamic ambient floats
      group.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

      // Rotate group dynamically based on mouse tracking coordinates
      if (isRotating && isAutoRotating) {
        // Auto-orbit rotate smoothly in passive state
        group.rotation.y += 0.012;
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetY + Math.sin(elapsedTime * 0.6) * 0.08, 0.05);
      } else {
        // Direct manual mouse dragging control
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetX, 0.08);
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetY, 0.08);
      }

      // Special active effects for select items
      if (modelType === "oculus" && extraVisualizerMesh) {
        extraVisualizerMesh.rotation.z -= 0.008;
        extraVisualizerMesh.position.y = Math.sin(elapsedTime * 3) * 0.03;
      } else if (modelType === "audio" && extraVisualizerMesh) {
        extraVisualizerMesh.rotation.z += 0.003;
        // Pulse ring scale to simulate active audio sonar
        const scaleVal = 1 + Math.sin(elapsedTime * 4) * 0.12;
        extraVisualizerMesh.scale.set(scaleVal, scaleVal, scaleVal);
      }

      // Rotate light background particle matrix
      if (particleSystem) {
        particleSystem.rotation.y = elapsedTime * 0.03;
        particleSystem.rotation.x = elapsedTime * 0.02;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. Cleanup and component unmounting (crucial for WebGL Memory Safety)
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mousedown", handleMouseDown);
      }
      window.removeEventListener("mouseup", handleMouseUp);
      
      // Free THREE resources
      pGeometry.dispose();
      pMaterial.dispose();
      scene.clear();

      if (rendererRef.current) {
        rendererRef.current.dispose();
        if (rendererRef.current.domElement && parent.contains(rendererRef.current.domElement)) {
          parent.removeChild(rendererRef.current.domElement);
        }
      }
    };
  }, [modelType, colorHex, isAutoRotating, isRotating]);

  return (
    <div className="relative w-full h-full min-h-[350px] md:min-h-[450px] flex items-center justify-center cursor-grab active:cursor-grabbing">
      <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden" />
      {/* Dynamic 3D interactive manual guide overlays */}
      <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-800/80 pointer-events-none text-[10px] tracking-widest text-slate-400 font-mono text-center flex items-center gap-1.5 shadow-lg select-none uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
        Drag to Orbit 3D
      </div>
    </div>
  );
}
