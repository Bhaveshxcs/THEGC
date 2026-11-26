import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scene3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x8b5cf6, 40, 50); // Violet
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xf472b6, 35, 50); // Pink
    pointLight2.position.set(-10, -8, 8);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x22d3ee, 25, 40); // Cyan
    pointLight3.position.set(0, 12, -5);
    scene.add(pointLight3);

    // Group for objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central 3D Chat Crystal (Icosahedron with wireframe + glass layer)
    const crystalGeo = new THREE.IcosahedronGeometry(2.4, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      emissive: 0x2e1065,
      metalness: 0.1,
      roughness: 0.2,
      transmission: 0.7,
      thickness: 1.2,
      transparent: true,
      opacity: 0.85,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    mainGroup.add(crystalMesh);

    // Crystal Wireframe Cage
    const wireGeo = new THREE.IcosahedronGeometry(2.5, 0);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf472b6,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    crystalMesh.add(wireMesh);

    // 2. 3D Floating Torus (Neon ring orbiting crystal)
    const torusGeo = new THREE.TorusGeometry(4.2, 0.12, 16, 64);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      metalness: 0.8,
      roughness: 0.2,
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.rotation.x = Math.PI / 3;
    torusMesh.rotation.y = Math.PI / 6;
    mainGroup.add(torusMesh);

    // 3. 3D Floating Gaming Dice (Rounded Box)
    const diceGeo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
    const diceMat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      emissive: 0x831843,
      metalness: 0.3,
      roughness: 0.2,
    });
    const diceMesh = new THREE.Mesh(diceGeo, diceMat);
    diceMesh.position.set(-6.5, 2.8, -2);
    mainGroup.add(diceMesh);

    // 4. 3D Floating Diamond / Anime Star
    const starGeo = new THREE.OctahedronGeometry(1.1, 0);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xb45309,
      metalness: 0.5,
      roughness: 0.3,
    });
    const starMesh = new THREE.Mesh(starGeo, starMat);
    starMesh.position.set(6.8, -2.5, -1);
    mainGroup.add(starMesh);

    // 5. 3D Floating Audio Orb / Sphere
    const sphereGeo = new THREE.SphereGeometry(0.9, 32, 32);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x581c87,
      metalness: 0.4,
      roughness: 0.2,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.position.set(5.5, 4.2, -3);
    mainGroup.add(sphereMesh);

    // 6. Particle Field (Glowing Stardust Dust)
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colors = [
      new THREE.Color(0x8b5cf6), // violet
      new THREE.Color(0xf472b6), // pink
      new THREE.Color(0x22d3ee), // cyan
    ];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 35;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const c = colors[Math.floor(Math.random() * colors.length)];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Mouse movement state
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Scroll state
    let scrollProgress = 0;
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        scrollProgress = window.scrollY / maxScroll;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      if (!prefersReducedMotion) {
        // Rotate crystal
        crystalMesh.rotation.y = elapsedTime * 0.35 + mouse.x * 0.4;
        crystalMesh.rotation.x = Math.sin(elapsedTime * 0.25) * 0.2 + mouse.y * 0.3;

        // Rotate torus ring
        torusMesh.rotation.z = elapsedTime * 0.2;
        torusMesh.rotation.x = Math.PI / 3 + Math.cos(elapsedTime * 0.2) * 0.15;

        // Floating animations
        diceMesh.rotation.x += 0.008;
        diceMesh.rotation.y += 0.012;
        diceMesh.position.y = 2.8 + Math.sin(elapsedTime * 1.5) * 0.35;

        starMesh.rotation.y += 0.015;
        starMesh.rotation.z += 0.008;
        starMesh.position.y = -2.5 + Math.cos(elapsedTime * 1.8) * 0.3;

        sphereMesh.position.y = 4.2 + Math.sin(elapsedTime * 1.2 + 1) * 0.25;

        // Particles rotation
        particleSystem.rotation.y = elapsedTime * 0.04;
        particleSystem.rotation.x = elapsedTime * 0.02;

        // Whole group parallax response
        mainGroup.rotation.y = mouse.x * 0.3 + scrollProgress * Math.PI * 0.6;
        mainGroup.rotation.x = -mouse.y * 0.25;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      // Clean disposal
      renderer.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      diceGeo.dispose();
      diceMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-85"
      style={{
        maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)',
      }}
    />
  );
}
