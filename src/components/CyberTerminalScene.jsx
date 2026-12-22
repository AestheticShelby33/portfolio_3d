import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PROJECTS } from '../data/portfolioData.js';

function drawCrtScreen(ctx, width, height, project, time) {
  ctx.save();
  // Deep phosphor backdrop
  ctx.fillStyle = '#031214';
  ctx.fillRect(0, 0, width, height);

  // Subtle radial glow
  const accent = project?.accent || '#00f5d4';
  const grad = ctx.createRadialGradient(width * 0.5, height * 0.45, 20, width * 0.5, height * 0.5, width * 0.72);
  grad.addColorStop(0, accent + '2e');
  grad.addColorStop(0.65, '#041418');
  grad.addColorStop(1, '#02070a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Scanlines
  ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
  for (let y = 0; y < height; y += 4) {
    ctx.fillRect(0, y, width, 2);
  }

  // Outer phosphor frame
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 14;
  ctx.strokeRect(18, 18, width - 36, height - 36);
  ctx.shadowBlur = 0;

  // Header bar
  ctx.fillStyle = accent + '22';
  ctx.fillRect(22, 22, width - 44, 42);
  ctx.fillStyle = accent;
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText('ALTON_OS // CRT_TERMINAL v2.6', 36, 50);

  // Status indicator
  const blink = Math.floor(time * 2.5) % 2 === 0;
  ctx.fillStyle = blink ? '#00f5d4' : '#0b3d39';
  ctx.beginPath();
  ctx.arc(width - 48, 43, 7, 0, Math.PI * 2);
  ctx.fill();

  // Main terminal output
  const lines = project
    ? [
        `CARTRIDGE: ${project.slot}`,
        `MODULE:    ${project.shortName}`,
        '--------------------------------',
        ...project.crtLines,
      ]
    : [
        '> INIT ALTON_OS...',
        'DEV:   ALTON KUMAR DAS',
        'ROLE:  SOFTWARE ENGINEER',
        'LOC:   BENGALURU, IN',
        '--------------------------------',
        'JAVA // SPRING // KAFKA // AWS',
        'REACT // ANGULAR // AGENTIC RAG',
      ];

  ctx.font = '600 22px "JetBrains Mono", monospace';
  let y = 114;
  lines.forEach((line, idx) => {
    if (idx === 0) {
      ctx.fillStyle = '#ffb703';
    } else if (line.startsWith('---')) {
      ctx.fillStyle = accent + '66';
    } else if (line.includes('STATUS') || line.includes('LIVE')) {
      ctx.fillStyle = '#00f5d4';
    } else {
      ctx.fillStyle = '#d9f9f5';
    }
    ctx.fillText(line, 38, y);
    y += 38;
  });

  // Blinking cursor prompt
  ctx.fillStyle = accent;
  ctx.fillText(`> READY_${blink ? '█' : ' '}`, 38, height - 48);

  // Moving CRT refresh bar
  const barY = (time * 95) % height;
  const barGrad = ctx.createLinearGradient(0, barY - 24, 0, barY + 24);
  barGrad.addColorStop(0, 'rgba(0, 245, 212, 0)');
  barGrad.addColorStop(0.5, accent + '1f');
  barGrad.addColorStop(1, 'rgba(0, 245, 212, 0)');
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, barY - 24, width, 48);

  ctx.restore();
}

export default function CyberTerminalScene({ activeProjectId }) {
  const containerRef = useRef(null);
  const activeProjectRef = useRef(activeProjectId);

  useEffect(() => {
    activeProjectRef.current = activeProjectId;
  }, [activeProjectId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#05060c');
    scene.fog = new THREE.FogExp2('#05060c', 0.042);

    const width = window.innerWidth;
    const height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(-0.2, 1.85, 8.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight('#8fb8d8', 0.65);
    scene.add(ambient);

    const cyanLight = new THREE.PointLight('#00f5d4', 28, 22);
    cyanLight.position.set(2.8, 3.2, 4.5);
    scene.add(cyanLight);

    const magentaLight = new THREE.PointLight('#ff2e93', 24, 24);
    magentaLight.position.set(-4.5, 2.2, 2.5);
    scene.add(magentaLight);

    const amberLight = new THREE.PointLight('#ffb703', 14, 18);
    amberLight.position.set(4.5, -0.2, -2.5);
    scene.add(amberLight);

    // Infinite Retro Grid Floor
    const gridHelper = new THREE.GridHelper(64, 64, '#00f5d4', '#ff2e93');
    gridHelper.position.y = -2.25;
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.opacity = 0.28;
        m.transparent = true;
      });
    } else {
      gridHelper.material.opacity = 0.26;
      gridHelper.material.transparent = true;
    }
    scene.add(gridHelper);

    // Distant Synthwave Halo Ring
    const haloGeo = new THREE.TorusGeometry(6.8, 0.08, 16, 100);
    const haloMat = new THREE.MeshBasicMaterial({ color: '#ff2e93', transparent: true, opacity: 0.42 });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.set(2.4, 2.1, -18);
    scene.add(halo);

    const haloInnerGeo = new THREE.TorusGeometry(5.6, 0.035, 12, 90);
    const haloInnerMat = new THREE.MeshBasicMaterial({ color: '#00f5d4', transparent: true, opacity: 0.32 });
    const haloInner = new THREE.Mesh(haloInnerGeo, haloInnerMat);
    haloInner.position.set(2.4, 2.1, -18.2);
    scene.add(haloInner);

    // Main CRT Terminal Group (shifted right on desktop so left hero text stays super clean)
    const terminalGroup = new THREE.Group();
    const isDesktop = width >= 980;
    terminalGroup.position.set(isDesktop ? 2.55 : 0, isDesktop ? 0.15 : 0.7, 0);
    terminalGroup.rotation.y = isDesktop ? -0.36 : 0;
    scene.add(terminalGroup);

    // Shared materials
    const shellMat = new THREE.MeshStandardMaterial({
      color: '#101625',
      roughness: 0.42,
      metalness: 0.65,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: '#1a2338',
      roughness: 0.3,
      metalness: 0.75,
    });
    const cyanEmissive = new THREE.MeshStandardMaterial({
      color: '#00f5d4',
      emissive: '#00f5d4',
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const magentaEmissive = new THREE.MeshStandardMaterial({
      color: '#ff2e93',
      emissive: '#ff2e93',
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });

    // CRT Monitor Outer Housing
    const crtBack = new THREE.Mesh(new THREE.BoxGeometry(3.5, 2.75, 2.3), shellMat);
    crtBack.position.set(0, 0.9, -0.35);
    terminalGroup.add(crtBack);

    // Tapered Rear Tube Block
    const crtRear = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.95, 0.85), trimMat);
    crtRear.position.set(0, 0.92, -1.7);
    terminalGroup.add(crtRear);

    // Front Bezel Frame
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(3.72, 2.96, 0.28), trimMat);
    bezel.position.set(0, 0.9, 0.82);
    terminalGroup.add(bezel);

    // Neon Bezel Edge Strips
    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.055, 0.06), cyanEmissive);
    topStrip.position.set(0, 2.28, 0.98);
    terminalGroup.add(topStrip);

    const botStrip = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.045, 0.06), magentaEmissive);
    botStrip.position.set(0, -0.47, 0.98);
    terminalGroup.add(botStrip);

    // Dynamic CanvasTexture for CRT screen
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 512;
    screenCanvas.height = 384;
    const screenCtx = screenCanvas.getContext('2d');
    drawCrtScreen(screenCtx, 512, 384, PROJECTS[0], 0);

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;

    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTexture,
      emissiveMap: screenTexture,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 0.95,
      roughness: 0.14,
      metalness: 0.1,
    });
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.06, 2.28), screenMat);
    screenMesh.position.set(0, 0.93, 0.97);
    terminalGroup.add(screenMesh);

    // Side Vents
    for (let i = 0; i < 4; i++) {
      const ventGeo = new THREE.BoxGeometry(0.08, 0.12, 1.3);
      const ventL = new THREE.Mesh(ventGeo, cyanEmissive);
      ventL.position.set(-1.77, 0.55 + i * 0.28, -0.35);
      terminalGroup.add(ventL);

      const ventR = new THREE.Mesh(ventGeo, magentaEmissive);
      ventR.position.set(1.77, 0.55 + i * 0.28, -0.35);
      terminalGroup.add(ventR);
    }

    // Monitor Stand Pedestal
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.34, 1.65), shellMat);
    pedestal.position.set(0, -0.68, -0.15);
    terminalGroup.add(pedestal);

    // Retro Keyboard Deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.28, 1.5), trimMat);
    deck.position.set(0, -1.02, 1.25);
    deck.rotation.x = 0.24;
    terminalGroup.add(deck);

    // Glowing Keycaps Matrix
    const keyGeo = new THREE.BoxGeometry(0.24, 0.08, 0.22);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 10; col++) {
        const isAccent = (row === 0 && col > 7) || (row === 2 && col === 4);
        const keyMat = new THREE.MeshStandardMaterial({
          color: isAccent ? '#ff2e93' : '#0b222c',
          emissive: isAccent ? '#ff2e93' : '#00f5d4',
          emissiveIntensity: isAccent ? 1.15 : 0.35,
          roughness: 0.3,
        });
        const key = new THREE.Mesh(keyGeo, keyMat);
        key.position.set(-1.45 + col * 0.32, 0.16, -0.32 + row * 0.32);
        deck.add(key);
      }
    }

    // Arcade Floating Cartridges (matching VOLT, REACTIFI, ESSENTIALS)
    const cartridges = [];
    PROJECTS.forEach((project, idx) => {
      const cGroup = new THREE.Group();
      const bodyGeo = new THREE.BoxGeometry(0.68, 0.92, 0.16);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: '#0e1526',
        emissive: project.accent,
        emissiveIntensity: 0.18,
        roughness: 0.28,
        metalness: 0.72,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      cGroup.add(body);

      const stripeGeo = new THREE.BoxGeometry(0.54, 0.12, 0.18);
      const stripeMat = new THREE.MeshStandardMaterial({
        color: project.accent,
        emissive: project.accent,
        emissiveIntensity: 1.5,
      });
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      stripe.position.y = 0.26;
      cGroup.add(stripe);

      const baseX = -1.25 + idx * 1.25;
      cGroup.position.set(baseX, -1.75, 2.55);
      cGroup.rotation.x = -0.18;
      terminalGroup.add(cGroup);
      cartridges.push({ group: cGroup, bodyMat, stripeMat, id: project.id, baseX, idx });
    });

    // Floating Wireframe Polyhedra
    const floaters = [];
    const floatConfigs = [
      { pos: [-5.2, 2.8, -6.5], color: '#00f5d4', size: 0.7 },
      { pos: [6.4, 3.6, -7.2], color: '#ff2e93', size: 0.85 },
      { pos: [-3.8, -0.4, -4.5], color: '#ffb703', size: 0.45 },
      { pos: [5.6, -0.6, -3.5], color: '#00f5d4', size: 0.5 },
    ];
    floatConfigs.forEach((cfg) => {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(cfg.size, 0),
        new THREE.MeshBasicMaterial({ color: cfg.color, wireframe: true, transparent: true, opacity: 0.52 })
      );
      mesh.position.set(...cfg.pos);
      scene.add(mesh);
      floaters.push(mesh);
    });

    // Star / Data Dust Field
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 18;
      positions[i * 3 + 2] = -Math.random() * 24 + 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#00f5d4',
      size: 0.065,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interaction state
    const pointer = { x: 0, y: 0 };
    let scrollProgress = 0;

    const handleMouseMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const desktop = w >= 980;
      terminalGroup.position.x = desktop ? 2.55 : 0;
      terminalGroup.position.y = desktop ? 0.15 : 0.7;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    // Animation loop
    let animId = 0;
    let lastDraw = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle terminal float & mouse parallax
      const desktop = window.innerWidth >= 980;
      const baseRotY = desktop ? -0.36 : 0;
      terminalGroup.position.y = (desktop ? 0.15 : 0.7) + Math.sin(t * 1.1) * 0.12 - scrollProgress * 0.9;
      terminalGroup.rotation.y = THREE.MathUtils.lerp(
        terminalGroup.rotation.y,
        baseRotY + pointer.x * 0.22 + scrollProgress * 0.5,
        0.05
      );
      terminalGroup.rotation.x = THREE.MathUtils.lerp(
        terminalGroup.rotation.x,
        -pointer.y * 0.08 + scrollProgress * 0.12,
        0.05
      );

      // Camera glide with scroll
      const targetCamZ = 8.8 + Math.sin(scrollProgress * Math.PI) * 1.4;
      const targetCamY = 1.85 - scrollProgress * 0.45 + pointer.y * 0.3;
      const targetCamX = -0.2 + pointer.x * 0.45;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);
      camera.lookAt(desktop ? 1.05 : 0, 0.25, 0);

      // Scroll synthwave grid toward camera
      gridHelper.position.z = (t * 0.9) % 1;

      // Halo subtle rotation
      halo.rotation.z = t * 0.08;
      haloInner.rotation.z = -t * 0.12;

      // Cartridges animation
      const currentProjId = activeProjectRef.current;
      cartridges.forEach((c) => {
        const isActive = c.id === currentProjId;
        const targetY = isActive ? -1.28 + Math.sin(t * 2.5) * 0.06 : -1.78 + Math.sin(t * 1.6 + c.idx) * 0.05;
        c.group.position.y = THREE.MathUtils.lerp(c.group.position.y, targetY, 0.08);
        c.group.rotation.y = THREE.MathUtils.lerp(
          c.group.rotation.y,
          isActive ? Math.sin(t * 1.4) * 0.28 : 0,
          0.08
        );
        c.bodyMat.emissiveIntensity = THREE.MathUtils.lerp(c.bodyMat.emissiveIntensity, isActive ? 0.55 : 0.16, 0.08);
        c.stripeMat.emissiveIntensity = THREE.MathUtils.lerp(c.stripeMat.emissiveIntensity, isActive ? 2.4 : 1.0, 0.08);
      });

      // Polyhedra & particles
      floaters.forEach((f, idx) => {
        f.rotation.x = t * 0.4 + idx;
        f.rotation.y = t * 0.55 + idx;
        f.position.y += Math.sin(t + idx * 1.7) * 0.002;
      });
      particles.rotation.y = t * 0.02;

      // Redraw CRT canvas texture ~10fps for crisp low-overhead animation
      if (t - lastDraw > 0.1) {
        const proj = PROJECTS.find((p) => p.id === currentProjId) || null;
        drawCrtScreen(screenCtx, 512, 384, proj, t);
        screenTexture.needsUpdate = true;
        lastDraw = t;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      screenTexture.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="cyber-canvas-wrap" aria-hidden="true" />;
}
