"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Fundo 3D leve em Three.js para o herói da landing page:
 * anel graduado estilo conta-giros + grade de oficina + partículas sutis.
 * Respeita prefers-reduced-motion e libera todos os recursos ao desmontar.
 */
export function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 560;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 8.2);

    const group = new THREE.Group();
    group.position.set(2.1, 0.1, -0.5);
    scene.add(group);

    // Anel externo wireframe (lembra aro/conta-giros)
    const outerGeo = new THREE.TorusGeometry(2.35, 0.04, 10, 72);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xff6b35,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const outerRing = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerRing);

    // Anel interno em grafite
    const innerGeo = new THREE.TorusGeometry(1.7, 0.03, 8, 48);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const innerRing = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerRing);

    // Marcas radiais ao redor do aro
    const ticksGeo = new THREE.BufferGeometry();
    const tickPositions: number[] = [];
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const r1 = 2.02;
      const r2 = i % 3 === 0 ? 2.26 : 2.14;
      tickPositions.push(Math.cos(a) * r1, Math.sin(a) * r1, 0);
      tickPositions.push(Math.cos(a) * r2, Math.sin(a) * r2, 0);
    }
    ticksGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPositions, 3));
    const ticksMat = new THREE.LineBasicMaterial({
      color: 0xff6b35,
      transparent: true,
      opacity: 0.45,
    });
    const ticks = new THREE.LineSegments(ticksGeo, ticksMat);
    group.add(ticks);

    // Grade de piso técnica
    const grid = new THREE.GridHelper(18, 22, 0x334155, 0x1e2530);
    grid.position.set(0, -2.5, -2);
    grid.rotation.x = 0.14;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.28;
    }
    scene.add(grid);

    // Partículas discretas em cobre e cinza
    const count = 90;
    const ptsGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xff8559,
      size: 0.05,
      transparent: true,
      opacity: 0.5,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    scene.add(points);

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * 0.35;
      targetY = ny * 0.25;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      const t = (now - start) * 0.001;
      if (!reducedMotion) {
        group.rotation.z = t * 0.14;
        innerRing.rotation.x = Math.sin(t * 0.45) * 0.22;
        innerRing.rotation.y = Math.cos(t * 0.35) * 0.25;
        group.rotation.y += (targetX - group.rotation.y) * 0.04;
        group.rotation.x += (-targetY - group.rotation.x) * 0.04;
        points.rotation.y = t * 0.025;
      }
      renderer?.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      renderFrame(start);
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ticksGeo.dispose();
      ticksMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      grid.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true" />;
}
