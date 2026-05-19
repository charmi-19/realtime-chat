import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';

interface ThreeIconState {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  mesh: THREE.Mesh;
  wireframe: THREE.LineSegments;
  animationId: number;
  isTriggered: boolean;
  triggerTime: number;
}

export function useThreeIcon(containerRef: React.RefObject<HTMLDivElement | null>) {
  const stateRef = useRef<ThreeIconState | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 3;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Geometry
    const geometry = new THREE.IcosahedronGeometry(0.9, 1);

    // Solid mesh
    const material = new THREE.MeshPhongMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.15,
      shininess: 100,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Wireframe overlay
    const wireframeMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.6,
    });
    const wireframeGeo = new THREE.WireframeGeometry(geometry);
    const wireframe = new THREE.LineSegments(wireframeGeo, wireframeMat);
    scene.add(wireframe);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x22d3ee, 0.3);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x22d3ee, 1, 10);
    pointLight.position.set(2, 2, 3);
    scene.add(pointLight);

    const state: ThreeIconState = {
      scene,
      camera,
      renderer,
      mesh,
      wireframe,
      animationId: 0,
      isTriggered: false,
      triggerTime: 0,
    };

    stateRef.current = state;

    // Animation loop
    const animate = () => {
      state.animationId = requestAnimationFrame(animate);

      const time = Date.now() * 0.001;

      if (state.isTriggered) {
        const elapsed = time - state.triggerTime;
        const duration = 1.0;

        if (elapsed < duration) {
          const progress = elapsed / duration;
          // Burst: scale pulse
          const scale = 1 + 0.4 * Math.sin(progress * Math.PI);
          mesh.scale.setScalar(scale);
          wireframe.scale.setScalar(scale);
          // Fast spin
          mesh.rotation.x += 0.12;
          mesh.rotation.y += 0.15;
          wireframe.rotation.copy(mesh.rotation);
          // Flash brighter
          (material as THREE.MeshPhongMaterial).opacity = 0.15 + 0.35 * Math.sin(progress * Math.PI);
          (wireframeMat as THREE.LineBasicMaterial).opacity = 0.6 + 0.4 * Math.sin(progress * Math.PI);
        } else {
          state.isTriggered = false;
          mesh.scale.setScalar(1);
          wireframe.scale.setScalar(1);
          (material as THREE.MeshPhongMaterial).opacity = 0.15;
          (wireframeMat as THREE.LineBasicMaterial).opacity = 0.6;
        }
      } else {
        // Idle: slow rotation
        mesh.rotation.x = time * 0.2;
        mesh.rotation.y = time * 0.3;
        wireframe.rotation.copy(mesh.rotation);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(state.animationId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      wireframeMat.dispose();
      wireframeGeo.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [containerRef]);

  const triggerAnimation = useCallback(() => {
    if (stateRef.current) {
      stateRef.current.isTriggered = true;
      stateRef.current.triggerTime = Date.now() * 0.001;
    }
  }, []);

  return { triggerAnimation };
}
