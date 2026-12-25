import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      // Graceful fallback when WebGL is unavailable
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 16;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Soft pastel lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffe4f2, 0.85);
    dirLight.position.set(5, 8, 10);
    scene.add(dirLight);

    // Geometries
    const sphereGeo = new THREE.SphereGeometry(0.32, 16, 16);
    const octaGeo = new THREE.OctahedronGeometry(0.38, 0);

    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, 0.15);
    heartShape.bezierCurveTo(0, 0.35, -0.35, 0.35, -0.35, 0.1);
    heartShape.bezierCurveTo(-0.35, -0.1, 0, -0.25, 0, -0.4);
    heartShape.bezierCurveTo(0, -0.25, 0.35, -0.1, 0.35, 0.1);
    heartShape.bezierCurveTo(0.35, 0.35, 0, 0.35, 0, 0.15);
    const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    heartGeo.center();

    const pastelColors = [0xf8bbd0, 0xdccbff, 0xddf2ff, 0xfff0b8, 0xddf5e7, 0xffc6e0];
    const materials = pastelColors.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: hex,
          roughness: 0.35,
          metalness: 0.05,
          transparent: true,
          opacity: 0.72,
        }),
    );

    interface FloatingObj {
      mesh: THREE.Mesh;
      baseY: number;
      speed: number;
      amp: number;
      phase: number;
      rotX: number;
      rotY: number;
    }

    const objects: FloatingObj[] = [];
    const total = window.innerWidth < 768 ? 14 : 24;
    const geos = [heartGeo, octaGeo, sphereGeo];

    for (let i = 0; i < total; i += 1) {
      const geo = geos[i % geos.length];
      const mat = materials[i % materials.length];
      const mesh = new THREE.Mesh(geo, mat);
      const spreadX = window.innerWidth < 768 ? 12 : 22;
      mesh.position.set(
        (Math.random() - 0.5) * spreadX,
        (Math.random() - 0.5) * 14,
        -4 + Math.random() * 7,
      );
      const scale = 0.65 + Math.random() * 0.75;
      mesh.scale.setScalar(scale);
      scene.add(mesh);

      objects.push({
        mesh,
        baseY: mesh.position.y,
        speed: 0.35 + Math.random() * 0.55,
        amp: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        rotX: (Math.random() - 0.5) * 0.008,
        rotY: (Math.random() - 0.5) * 0.012,
      });
    }

    let rafId = 0;
    let isPaused = document.hidden;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      if (isPaused || !renderer) return;
      const t = clock.getElapsedTime();
      for (const obj of objects) {
        obj.mesh.position.y = obj.baseY + Math.sin(t * obj.speed + obj.phase) * obj.amp;
        obj.mesh.rotation.x += obj.rotX;
        obj.mesh.rotation.y += obj.rotY;
      }
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const handleResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handleVisibility = () => {
      isPaused = document.hidden;
      if (!isPaused) {
        clock.getDelta();
        rafId = window.requestAnimationFrame(renderLoop);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    if (!isPaused) {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      sphereGeo.dispose();
      octaGeo.dispose();
      heartGeo.dispose();
      materials.forEach((m) => m.dispose());
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};

export default ThreeBackground;
