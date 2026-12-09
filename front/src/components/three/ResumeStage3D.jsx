'use client';

import { Layers, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.36)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.14)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createBackingGridTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 724;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  const step = 32;
  for (let x = step; x < canvas.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 24);
    ctx.lineTo(x, canvas.height - 24);
    ctx.stroke();
  }
  for (let y = step; y < canvas.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(canvas.width - 24, y);
    ctx.stroke();
  }

  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  ctx.fillStyle = '#64748B';
  ctx.font = '500 13px monospace';
  ctx.fillText('ISO 216 · A4 (210 × 297 mm)', 36, canvas.height - 38);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawLines(ctx, x, y, widths, lineHeight, color) {
  ctx.fillStyle = color;
  let cy = y;
  for (let i = 0; i < widths.length; i += 1) {
    ctx.fillRect(x, cy, widths[i], 8);
    cy += lineHeight;
  }
  return cy;
}

function drawResumeCanvas(canvas, template) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const accent = template?.defaultAccent || '#2563EB';
  const style = template?.style || 'Single-column';
  const personal = template?.sampleData?.personal || {
    fullName: 'Claire Bennett',
    jobTitle: 'Senior Product Manager',
    email: 'claire.bennett@example.com',
    location: 'San Francisco, CA',
  };

  // Crisp paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  // Subtle top paper edge highlight
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, w, 12);

  if (style === 'Two-column') {
    // Left sidebar column
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, 0, 320, h);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 12, h);

    // Name & title in sidebar
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 34px sans-serif';
    ctx.fillText(personal.fullName, 36, 92);

    ctx.fillStyle = accent;
    ctx.font = '600 18px sans-serif';
    ctx.fillText(personal.jobTitle, 36, 126);

    ctx.fillStyle = '#64748B';
    ctx.font = '400 14px sans-serif';
    ctx.fillText(personal.email || 'email@example.com', 36, 168);
    ctx.fillText(personal.location || 'San Francisco, CA', 36, 192);

    // Sidebar section: Skills
    ctx.fillStyle = accent;
    ctx.font = '700 13px sans-serif';
    ctx.fillText('CORE SKILLS', 36, 260);
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(36, 272, 240, 2);

    const pills = ['Product Strategy', 'SQL & Analytics', 'Design Systems', 'B2B Billing', 'Roadmapping', 'API Platforms'];
    let py = 296;
    pills.forEach((label) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(36, py, 210, 30);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(36, py, 210, 30);
      ctx.fillStyle = '#334155';
      ctx.font = '500 13px sans-serif';
      ctx.fillText(label, 48, py + 20);
      py += 40;
    });

    // Sidebar Education
    ctx.fillStyle = accent;
    ctx.font = '700 13px sans-serif';
    ctx.fillText('EDUCATION', 36, 590);
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(36, 602, 240, 2);
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 15px sans-serif';
    ctx.fillText('B.S. Computer Science', 36, 634);
    ctx.fillStyle = '#64748B';
    ctx.font = '400 14px sans-serif';
    ctx.fillText('University of Washington', 36, 658);

    // Right main column
    ctx.fillStyle = accent;
    ctx.font = '700 14px sans-serif';
    ctx.fillText('PROFILE SUMMARY', 364, 86);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(364, 98, 596, 2);
    drawLines(ctx, 364, 120, [580, 560, 490], 20, '#475569');

    ctx.fillStyle = accent;
    ctx.font = '700 14px sans-serif';
    ctx.fillText('EXPERIENCE', 364, 224);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(364, 236, 596, 2);

    let ey = 272;
    const roles = [
      ['Senior Product Manager', 'Northstar Ledger · 2023 – Present'],
      ['Product Manager', 'MetricCloud · 2020 – 2023'],
      ['Associate Product Manager', 'SignalPath · 2018 – 2020'],
    ];
    roles.forEach(([roleTitle, meta]) => {
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 19px sans-serif';
      ctx.fillText(roleTitle, 364, ey);
      ctx.fillStyle = '#64748B';
      ctx.font = '500 14px sans-serif';
      ctx.fillText(meta, 364, ey + 24);
      drawLines(ctx, 364, ey + 44, [570, 540, 460], 20, '#64748B');
      ey += 155;
    });
  } else {
    const isSerif = style === 'Serif editorial';
    const headingFont = isSerif ? '700 40px Georgia, serif' : '700 40px sans-serif';
    const subFont = isSerif ? '500 20px Georgia, serif' : '500 20px sans-serif';

    ctx.fillStyle = accent;
    ctx.fillRect(68, 56, w - 136, 5);

    ctx.fillStyle = '#0F172A';
    ctx.font = headingFont;
    ctx.fillText(personal.fullName, 68, 118);

    ctx.fillStyle = accent;
    ctx.font = subFont;
    ctx.fillText(personal.jobTitle, 68, 152);

    ctx.fillStyle = '#64748B';
    ctx.font = '400 15px sans-serif';
    ctx.fillText(
      `${personal.email || 'claire@example.com'}  ·  ${personal.location || 'San Francisco, CA'}  ·  linkedin.com/in/claire`,
      68,
      186
    );

    // Summary
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 14px sans-serif';
    ctx.fillText('PROFESSIONAL SUMMARY', 68, 250);
    ctx.fillStyle = accent;
    ctx.fillRect(68, 262, 120, 2.5);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(188, 263, w - 256, 1.5);
    drawLines(ctx, 68, 286, [w - 140, w - 160, w - 280], 22, '#475569');

    // Work Experience
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 14px sans-serif';
    ctx.fillText('WORK EXPERIENCE', 68, 396);
    ctx.fillStyle = accent;
    ctx.fillRect(68, 408, 120, 2.5);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(188, 409, w - 256, 1.5);

    let ey = 446;
    const entries = [
      ['Northstar Ledger — Senior Product Manager', 'Mar 2023 – Present · San Francisco, CA'],
      ['MetricCloud — Product Manager', 'Jun 2020 – Feb 2023 · Seattle, WA'],
      ['SignalPath — Product Analyst', 'Jul 2018 – May 2020 · Seattle, WA'],
    ];
    entries.forEach(([title, date]) => {
      ctx.fillStyle = '#0F172A';
      ctx.font = isSerif ? '700 20px Georgia, serif' : '700 19px sans-serif';
      ctx.fillText(title, 68, ey);
      ctx.fillStyle = '#64748B';
      ctx.font = '500 14px sans-serif';
      ctx.fillText(date, 68, ey + 24);
      drawLines(ctx, 84, ey + 46, [w - 170, w - 210, w - 240], 22, '#475569');
      ey += 165;
    });

    // Education & Skills Footer Block
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 14px sans-serif';
    ctx.fillText('EDUCATION & SKILLS', 68, 965);
    ctx.fillStyle = accent;
    ctx.fillRect(68, 977, 120, 2.5);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(188, 978, w - 256, 1.5);

    ctx.fillStyle = '#0F172A';
    ctx.font = '600 16px sans-serif';
    ctx.fillText('University of Washington — B.S. Computer Science', 68, 1012);
    drawLines(ctx, 68, 1036, [w - 220, w - 340], 22, '#64748B');
  }
}

function createAccentOverlayTexture(accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 724;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Margin guides
  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  ctx.setLineDash([]);

  // Top highlight band
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = accentHex;
  ctx.fillRect(28, 28, canvas.width - 56, 78);

  // Corner brackets
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  const c = 18;
  const corners = [
    [28, 28, 1, 1],
    [canvas.width - 28, 28, -1, 1],
    [28, canvas.height - 28, 1, -1],
    [canvas.width - 28, canvas.height - 28, -1, -1],
  ];
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * c, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * c);
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function ResumeStage3D({ template, theme }) {
  const mountRef = useRef(null);
  const [exploded, setExploded] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const explodedRef = useRef(exploded);
  const templateRef = useRef(template);
  const themeRef = useRef(theme);
  const resetSignalRef = useRef(0);
  const drawTextureRef = useRef(null);
  const shadowMatRef = useRef(null);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    themeRef.current = theme;
    if (shadowMatRef.current) {
      shadowMatRef.current.opacity = theme === 'dark' ? 0.8 : 0.65;
      shadowMatRef.current.needsUpdate = true;
    }
  }, [theme]);

  useEffect(() => {
    templateRef.current = template;
    if (drawTextureRef.current) {
      drawTextureRef.current(template);
    }
  }, [template]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    let scene;
    let camera;
    let pmrem;
    let envRT;
    let rafId = 0;
    let timeoutId = 0;
    let destroyed = false;

    const disposables = [];
    const register = (item) => {
      disposables.push(item);
      return item;
    };

    try {
      const testCanvas = document.createElement('canvas');
      const probeGl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!probeGl) {
        setWebglFailed(true);
        return undefined;
      }

      const dbg = probeGl.getExtension('WEBGL_debug_renderer_info');
      const gpuName = dbg ? probeGl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '' : '';
      const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpuName);
      probeGl.getExtension('WEBGL_lose_context')?.loseContext();

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: isSoftwareGl ? 'low-power' : 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1.5 : 2));
      renderer.setSize(container.clientWidth || 480, container.clientHeight || 520);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFShadowMap;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';

      scene = new THREE.Scene();

      const width = container.clientWidth || 480;
      const height = container.clientHeight || 520;
      camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
      camera.position.set(0, 0.28, 6.2);
      camera.lookAt(0, 0, 0);

      // Studio environment reflections
      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();

      // 3-point lighting rig
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
      keyLight.position.set(3.4, 4.6, 5.2);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 16;
        keyLight.shadow.bias = -0.0005;
      }
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.65);
      fillLight.position.set(-4.2, 1.2, 3.5);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.5);
      rimLight.position.set(0, 3.8, -4.0);
      scene.add(rimLight);

      // Grounding radial contact shadow plane
      const shadowTex = register(createContactShadowTexture());
      const shadowMat = register(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: themeRef.current === 'dark' ? 0.8 : 0.65,
        })
      );
      shadowMatRef.current = shadowMat;
      const shadowPlane = new THREE.Mesh(
        register(new THREE.PlaneGeometry(4.4, 2.6)),
        shadowMat
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.set(0, -1.78, 0.1);
      scene.add(shadowPlane);

      // Composite A4 Folio Assembly Group
      const folioGroup = new THREE.Group();
      scene.add(folioGroup);

      // Part 1: Anodized Slate Folio Tray (Beveled ExtrudeGeometry)
      const trayShape = createRoundedRectShape(2.36, 3.22, 0.09);
      const trayGeo = register(
        new THREE.ExtrudeGeometry(trayShape, {
          depth: 0.045,
          bevelEnabled: true,
          bevelThickness: 0.015,
          bevelSize: 0.015,
          bevelSegments: 3,
        })
      );
      trayGeo.center();
      const trayMat = register(
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          metalness: 0.42,
          roughness: 0.44,
        })
      );
      const trayMesh = new THREE.Mesh(trayGeo, trayMat);
      trayMesh.position.z = -0.06;
      trayMesh.castShadow = !isSoftwareGl;
      trayMesh.receiveShadow = !isSoftwareGl;
      folioGroup.add(trayMesh);

      // Part 2: Brushed Aluminum Top Binder Clip Bar + Pins
      const clipMat = register(
        new THREE.MeshStandardMaterial({
          color: 0xcbd5e1,
          metalness: 0.88,
          roughness: 0.22,
        })
      );
      const clipBar = new THREE.Mesh(
        register(new THREE.BoxGeometry(0.92, 0.11, 0.07)),
        clipMat
      );
      clipBar.position.set(0, 1.56, 0.06);
      clipBar.castShadow = !isSoftwareGl;
      folioGroup.add(clipBar);

      const pinGeo = register(new THREE.CylinderGeometry(0.022, 0.022, 0.09, 16));
      pinGeo.rotateX(Math.PI / 2);
      const pinLeft = new THREE.Mesh(pinGeo, clipMat);
      pinLeft.position.set(-0.36, 1.56, 0.065);
      const pinRight = new THREE.Mesh(pinGeo, clipMat);
      pinRight.position.set(0.36, 1.56, 0.065);
      folioGroup.add(pinLeft, pinRight);

      // Part 3: Instanced Calibration Corner Markers on Tray
      const markerGeo = register(new THREE.BoxGeometry(0.06, 0.06, 0.02));
      const markerMat = register(
        new THREE.MeshStandardMaterial({
          color: 0x60a5fa,
          metalness: 0.5,
          roughness: 0.35,
        })
      );
      const markerInst = new THREE.InstancedMesh(markerGeo, markerMat, 4);
      const markerOffsets = [
        [-1.08, 1.51, -0.02],
        [1.08, 1.51, -0.02],
        [-1.08, -1.51, -0.02],
        [1.08, -1.51, -0.02],
      ];
      const dummy = new THREE.Object3D();
      markerOffsets.forEach(([mx, my, mz], i) => {
        dummy.position.set(mx, my, mz);
        dummy.updateMatrix();
        markerInst.setMatrixAt(i, dummy.matrix);
      });
      markerInst.instanceMatrix.needsUpdate = true;
      folioGroup.add(markerInst);

      // Part 4: Backing ISO 216 Calibration Grid Sheet (Layer 1)
      const backingTex = register(createBackingGridTexture());
      backingTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const backingSheet = new THREE.Mesh(
        register(new THREE.PlaneGeometry(2.1, 2.97)),
        register(
          new THREE.MeshStandardMaterial({
            map: backingTex,
            roughness: 0.85,
            metalness: 0.02,
          })
        )
      );
      backingSheet.position.z = 0.005;
      backingSheet.receiveShadow = !isSoftwareGl;
      folioGroup.add(backingSheet);

      // Part 5: Primary Resume Content Sheet (Layer 2 - Dynamic CanvasTexture)
      const resumeCanvas = document.createElement('canvas');
      resumeCanvas.width = 1024;
      resumeCanvas.height = 1448;
      drawResumeCanvas(resumeCanvas, templateRef.current);
      const resumeTex = register(new THREE.CanvasTexture(resumeCanvas));
      resumeTex.colorSpace = THREE.SRGBColorSpace;
      resumeTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

      const paperThicknessGeo = register(new THREE.BoxGeometry(2.1, 2.97, 0.016));
      const paperEdgeMat = register(
        new THREE.MeshStandardMaterial({
          color: 0xe2e8f0,
          roughness: 0.8,
        })
      );
      const paperFrontMat = register(
        new THREE.MeshStandardMaterial({
          map: resumeTex,
          roughness: 0.72,
          metalness: 0.02,
        })
      );
      const contentSheet = new THREE.Mesh(paperThicknessGeo, [
        paperEdgeMat,
        paperEdgeMat,
        paperEdgeMat,
        paperEdgeMat,
        paperFrontMat,
        paperEdgeMat,
      ]);
      contentSheet.position.z = 0.032;
      contentSheet.castShadow = !isSoftwareGl;
      folioGroup.add(contentSheet);

      // Part 6: Floating Layout Margin & Accent Layer (Layer 3)
      const overlayTex = register(
        createAccentOverlayTexture(templateRef.current?.defaultAccent || '#2563EB')
      );
      const overlayMat = register(
        new THREE.MeshBasicMaterial({
          map: overlayTex,
          transparent: true,
          opacity: 0.25,
          depthWrite: false,
        })
      );
      const overlaySheet = new THREE.Mesh(
        register(new THREE.PlaneGeometry(2.1, 2.97)),
        overlayMat
      );
      overlaySheet.position.z = 0.055;
      folioGroup.add(overlaySheet);

      // Expose dynamic texture redraw without recreating WebGL pipeline
      drawTextureRef.current = (nextTpl) => {
        drawResumeCanvas(resumeCanvas, nextTpl);
        resumeTex.needsUpdate = true;

        const nextOverlayTex = createAccentOverlayTexture(nextTpl?.defaultAccent || '#2563EB');
        overlayMat.map.dispose();
        overlayMat.map = nextOverlayTex;
        overlayMat.needsUpdate = true;
      };

      // Interactive Pointer Drag & Hover Tilt State
      let isDragging = false;
      let lastX = 0;
      let lastY = 0;
      let targetYaw = -0.22;
      let targetPitch = 0.1;
      let currentYaw = -0.22;
      let currentPitch = 0.1;
      let layerOffset1 = 0;
      let layerOffset2 = 0;
      let lastReset = resetSignalRef.current;

      const onPointerDown = (e) => {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        renderer.domElement.style.cursor = 'grabbing';
      };

      const onPointerMove = (e) => {
        if (isDragging) {
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          targetYaw = THREE.MathUtils.clamp(targetYaw + dx * 0.006, -0.78, 0.78);
          targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.005, -0.45, 0.45);
        } else {
          const rect = renderer.domElement.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          if (!explodedRef.current) {
            targetYaw = THREE.MathUtils.clamp(nx * 0.18 - 0.14, -0.5, 0.5);
            targetPitch = THREE.MathUtils.clamp(ny * 0.12 + 0.06, -0.3, 0.3);
          }
        }
      };

      const onPointerUp = () => {
        isDragging = false;
        renderer.domElement.style.cursor = 'grab';
      };

      renderer.domElement.style.cursor = 'grab';
      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);

      const handleContextLost = (e) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      const handleContextRestored = () => {
        setWebglFailed(false);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.max(entry.contentRect.width, 1);
          const h = Math.max(entry.contentRect.height, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      });
      resizeObserver.observe(container);

      let prevTime = performance.now();
      let elapsed = 0;

      const scheduleNext = () => {
        if (destroyed) return;
        if (isSoftwareGl) {
          const gl = renderer.getContext();
          if (gl && typeof gl.fenceSync === 'function') {
            const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
            gl.flush();
            if (sync) gl.deleteSync(sync);
          }
          timeoutId = window.setTimeout(() => {
            if (!destroyed) rafId = window.requestAnimationFrame(renderFrame);
          }, 80);
        } else {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      const renderFrame = (now) => {
        if (destroyed) return;
        const dt = Math.min((now - prevTime) / 1000, 0.05);
        prevTime = now;
        elapsed += dt;

        if (resetSignalRef.current !== lastReset) {
          lastReset = resetSignalRef.current;
          targetYaw = explodedRef.current ? -0.45 : -0.22;
          targetPitch = explodedRef.current ? 0.14 : 0.1;
        }

        const wantYaw = explodedRef.current && !isDragging ? Math.min(targetYaw, -0.38) : targetYaw;
        currentYaw = THREE.MathUtils.damp(currentYaw, wantYaw, 6, dt);
        currentPitch = THREE.MathUtils.damp(currentPitch, targetPitch, 6, dt);

        const targetLayer1 = explodedRef.current ? 0.24 : 0.032;
        const targetLayer2 = explodedRef.current ? 0.48 : 0.055;
        layerOffset1 = THREE.MathUtils.damp(layerOffset1, targetLayer1, 7, dt);
        layerOffset2 = THREE.MathUtils.damp(layerOffset2, targetLayer2, 7, dt);

        folioGroup.rotation.y = currentYaw;
        folioGroup.rotation.x = currentPitch;
        folioGroup.position.y = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.035;

        contentSheet.position.z = layerOffset1;
        overlaySheet.position.z = layerOffset2;
        overlayMat.opacity = explodedRef.current ? 0.92 : 0.25;
        clipBar.position.z = explodedRef.current ? layerOffset1 + 0.03 : 0.06;
        pinLeft.position.z = clipBar.position.z + 0.005;
        pinRight.position.z = clipBar.position.z + 0.005;

        renderer.render(scene, camera);
        scheduleNext();
      };

      rafId = window.requestAnimationFrame(renderFrame);

      return () => {
        destroyed = true;
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timeoutId);
        resizeObserver.disconnect();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
        drawTextureRef.current = null;
        shadowMatRef.current = null;
        disposables.forEach((d) => {
          if (d && typeof d.dispose === 'function') d.dispose();
        });
        if (envRT) envRT.dispose();
        if (pmrem) pmrem.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglFailed(true);
      return undefined;
    }
  }, []);

  if (webglFailed) {
    return (
      <div className="h-[460px] flex items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 p-6 text-center">
        <div>
          <p className="font-display text-[15px] font-semibold text-[#0F172A] dark:text-slate-100">
            {template?.name || 'Executive Slate'} · A4 Folio Preview
          </p>
          <p className="mt-1 text-[13px] text-[#64748B] dark:text-slate-400">
            Switch to 2D Live A4 view above to inspect exact document proportions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[460px] sm:h-[490px] w-full rounded-lg overflow-hidden border border-[#E2E8F0] dark:border-slate-800 bg-gradient-to-b from-[#F8FAFC] to-[#EEF2F6] dark:from-[#0F172A] dark:to-[#090D16]">
      <div ref={mountRef} className="w-full h-full" aria-label="Interactive 3D A4 Resume Stage" />

      {/* Solid HUD dock (no backdrop-blur over WebGL canvas) */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <span className="pointer-events-auto px-2.5 py-1.5 text-[11.5px] font-medium text-[#475569] dark:text-slate-300 bg-white/95 dark:bg-slate-900/95 border border-[#E2E8F0] dark:border-slate-700 rounded-lg">
          Drag to orbit · {template?.name}
        </span>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-lg border transition-colors ${
              exploded
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-white/95 dark:bg-slate-900/95 text-[#0F172A] dark:text-slate-100 border-[#E2E8F0] dark:border-slate-700 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {exploded ? 'Collapse Layers' : 'Explode Layers'}
          </button>

          <button
            type="button"
            onClick={() => {
              setExploded(false);
              resetSignalRef.current += 1;
            }}
            aria-label="Reset 3D view"
            title="Reset 3D view"
            className="p-1.5 bg-white/95 dark:bg-slate-900/95 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
