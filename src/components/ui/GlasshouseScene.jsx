import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

export default function GlasshouseScene({ activeTheme }) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return; // Graceful fallback
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, activeTheme === 'dark' ? 0.7 : 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, activeTheme === 'dark' ? 1.8 : 2.2);
    dirLight1.position.set(5, 8, 8);
    scene.add(dirLight1);

    const accentLightColor = activeTheme === 'dark' ? 0xffb224 : 0xd97706;
    const accentLight = new THREE.PointLight(accentLightColor, 2.5, 20);
    accentLight.position.set(-4, -2, 4);
    scene.add(accentLight);

    // 1. Frosted Glass Torus Knot
    const glassTorusGeo = new THREE.TorusKnotGeometry(1.6, 0.5, 128, 32, 2, 3);
    const glassTorusMat = new THREE.MeshPhysicalMaterial({
      color: activeTheme === 'dark' ? 0x22242a : 0xf4f5f8,
      metalness: 0.1,
      roughness: 0.18,
      transmission: 0.85,
      thickness: 1.8,
      ior: 1.5,
      reflectivity: 0.6,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      iridescence: 0.35,
      iridescenceIOR: 1.3,
    });
    const torusKnot = new THREE.Mesh(glassTorusGeo, glassTorusMat);
    torusKnot.position.set(3.5, 0.5, -2);
    scene.add(torusKnot);

    // 2. Brushed Metal Sphere
    const sphereGeo = new THREE.SphereGeometry(1.5, 64, 64);
    const metalMat = new THREE.MeshStandardMaterial({
      color: activeTheme === 'dark' ? 0x2a2c32 : 0xc8cbce,
      metalness: 0.85,
      roughness: 0.28,
    });
    const sphere = new THREE.Mesh(sphereGeo, metalMat);
    sphere.position.set(-4.2, 1.2, -4);
    scene.add(sphere);

    // 3. Floating Frosted Glass Slab
    const slabGeo = new THREE.BoxGeometry(3.2, 4.8, 0.4);
    const slabMat = new THREE.MeshPhysicalMaterial({
      color: activeTheme === 'dark' ? 0x16181c : 0xfbfcfd,
      roughness: 0.25,
      transmission: 0.75,
      thickness: 1.2,
      ior: 1.45,
      clearcoat: 0.8,
      iridescence: 0.4,
    });
    const slab = new THREE.Mesh(slabGeo, slabMat);
    slab.position.set(-1.8, -3.5, -1);
    slab.rotation.set(0.4, 0.5, -0.2);
    scene.add(slab);

    // Mouse and scroll parallax interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollProgress = 0;

    const handlePointerMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Pause when tab hidden
    let isVisible = true;
    const handleVisibility = () => {
      isVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibility);

    let animationId;
    let clock = new THREE.Clock();

    const animate = () => {
      if (isVisible) {
        const time = clock.getElapsedTime();

        // Smooth mouse lerp
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Slow calm rotation & floating movement
        torusKnot.rotation.x = time * 0.12;
        torusKnot.rotation.y = time * 0.16;
        torusKnot.position.y = 0.5 + Math.sin(time * 0.5) * 0.4 - scrollProgress * 3;
        torusKnot.position.x = 3.5 + mouseX * 0.8;

        sphere.position.y = 1.2 + Math.cos(time * 0.4) * 0.3 - scrollProgress * 4;
        sphere.position.x = -4.2 + mouseX * 0.5;

        slab.rotation.y = 0.5 + time * 0.08;
        slab.position.y = -3.5 + Math.sin(time * 0.3) * 0.25 - scrollProgress * 2;
        slab.position.x = -1.8 - mouseX * 0.6;

        // Accent light subtle drift
        accentLight.position.x = -4 + Math.sin(time * 0.5) * 2;
        accentLight.position.y = -2 + Math.cos(time * 0.4) * 2;

        camera.position.x = mouseX * 0.6;
        camera.position.y = mouseY * 0.4;
        camera.lookAt(0, -scrollProgress * 2, 0);

        renderer.render(scene, camera);
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      // Memory cleanup
      glassTorusGeo.dispose();
      glassTorusMat.dispose();
      sphereGeo.dispose();
      metalMat.dispose();
      slabGeo.dispose();
      slabMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [activeTheme, shouldReduceMotion]);

  if (shouldReduceMotion) {
    // Static pre-rendered studio backdrop for reduced motion
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/3 left-10 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    />
  );
}
