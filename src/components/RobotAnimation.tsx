import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
export const RobotAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!containerRef.current) return;
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });
    renderer.setSize(300, 300);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    // Robot parts
    const robotGroup = new THREE.Group();
    scene.add(robotGroup);
    // Head
    const head = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({
      color: 0x8a7aff,
      wireframe: true
    }));
    head.position.y = 1.5;
    robotGroup.add(head);
    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const eyeMaterial = new THREE.MeshBasicMaterial({
      color: 0xff7aaa
    });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.3, 1.5, 0.5);
    robotGroup.add(leftEye);
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.3, 1.5, 0.5);
    robotGroup.add(rightEye);
    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2, 1), new THREE.MeshBasicMaterial({
      color: 0x8a7aff,
      wireframe: true
    }));
    body.position.y = -0.5;
    robotGroup.add(body);
    // Arms
    const armGeometry = new THREE.BoxGeometry(0.3, 1.5, 0.3);
    const armMaterial = new THREE.MeshBasicMaterial({
      color: 0x8a7aff,
      wireframe: true
    });
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-1, 0, 0);
    robotGroup.add(leftArm);
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(1, 0, 0);
    robotGroup.add(rightArm);
    // Legs
    const legGeometry = new THREE.BoxGeometry(0.3, 1.5, 0.3);
    const legMaterial = new THREE.MeshBasicMaterial({
      color: 0x8a7aff,
      wireframe: true
    });
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.5, -2, 0);
    robotGroup.add(leftLeg);
    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.5, -2, 0);
    robotGroup.add(rightLeg);
    // Antenna
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), new THREE.MeshBasicMaterial({
      color: 0xff7aaa
    }));
    antenna.position.y = 2.2;
    robotGroup.add(antenna);
    const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), new THREE.MeshBasicMaterial({
      color: 0xff7aaa
    }));
    antennaTip.position.y = 2.5;
    robotGroup.add(antennaTip);
    // Position camera
    camera.position.z = 5;
    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      // Rotate robot
      robotGroup.rotation.y += 0.01;
      // Hover effect
      const time = Date.now() * 0.001;
      robotGroup.position.y = Math.sin(time) * 0.1;
      // Arm movement
      leftArm.rotation.x = Math.sin(time * 1.5) * 0.2;
      rightArm.rotation.x = Math.sin(time * 1.5 + Math.PI) * 0.2;
      // Eye pulse
      const pulseScale = Math.sin(time * 3) * 0.1 + 1;
      leftEye.scale.set(pulseScale, pulseScale, pulseScale);
      rightEye.scale.set(pulseScale, pulseScale, pulseScale);
      // Antenna tip pulse
      const antennaPulse = Math.sin(time * 5) * 0.2 + 1;
      antennaTip.scale.set(antennaPulse, antennaPulse, antennaPulse);
      renderer.render(scene, camera);
    };
    animate();
    // Responsive handling
    const handleResize = () => {
      renderer.setSize(300, 300);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);
  return <div className="fixed bottom-20 right-10 z-10 block">
      <div ref={containerRef} className="w-[300px] h-[300px]"></div>
    </div>;
};