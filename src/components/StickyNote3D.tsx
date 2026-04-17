import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

export function StickyNote3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const stickyNoteRef = useRef<THREE.Mesh | null>(null);
  const waterDropletsRef = useRef<THREE.Mesh[]>([]);
  const frameRef = useRef<number>(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfafafa);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 3, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);

    // Sticky Note Geometry (slightly curved for realism)
    const noteGeometry = new THREE.BoxGeometry(2.5, 0.08, 2.5);
    
    // Custom shader for note material
    const noteMaterial = new THREE.MeshStandardMaterial({
      color: 0xfff8e7,
      roughness: 0.8,
      metalness: 0.0,
    });

    const stickyNote = new THREE.Mesh(noteGeometry, noteMaterial);
    stickyNote.castShadow = true;
    stickyNote.receiveShadow = true;
    
    // Add slight curvature
    const positionAttribute = noteGeometry.attributes.position;
    for (let i = 0; i < positionAttribute.count; i++) {
      const x = positionAttribute.getX(i);
      const z = positionAttribute.getZ(i);
      const y = Math.sin(x * 0.5) * 0.02 + Math.sin(z * 0.5) * 0.02;
      positionAttribute.setY(i, y);
    }
    noteGeometry.computeVertexNormals();
    
    scene.add(stickyNote);
    stickyNoteRef.current = stickyNote;

    // Create water droplets
    const dropletGeometry = new THREE.SphereGeometry(0.04, 16, 16);
    const dropletMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x88ccff,
      transparent: true,
      opacity: 0.7,
      roughness: 0,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0,
    });

    // Add multiple water droplets
    const dropletPositions = [
      { x: 0.5, z: 0.3 },
      { x: -0.7, z: 0.5 },
      { x: 0.2, z: -0.6 },
      { x: -0.4, z: -0.2 },
      { x: 0.8, z: -0.4 },
      { x: -0.1, z: 0.8 },
      { x: 0.6, z: 0.7 },
      { x: -0.8, z: -0.6 },
    ];

    dropletPositions.forEach((pos) => {
      const droplet = new THREE.Mesh(dropletGeometry, dropletMaterial.clone());
      droplet.position.set(pos.x, 0.08, pos.z);
      droplet.scale.setScalar(0.8 + Math.random() * 0.4);
      droplet.castShadow = true;
      scene.add(droplet);
      waterDropletsRef.current.push(droplet);
    });

    // Ground plane
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.ShadowMaterial({ opacity: 0.1 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    scene.add(ground);

    setIsLoaded(true);

    // Animation
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / width) * 2 - 1;
      mouseY = (event.clientY / height) * 2 - 1;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        mouseX = (event.touches[0].clientX / width) * 2 - 1;
        mouseY = (event.touches[0].clientY / height) * 2 - 1;
      }
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('touchmove', onTouchMove);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);

      const time = Date.now() * 0.001;

      // Smooth camera rotation based on mouse
      targetRotationX = mouseY * 0.1;
      targetRotationY = mouseX * 0.1;

      if (stickyNoteRef.current) {
        stickyNoteRef.current.rotation.x += (targetRotationX - stickyNoteRef.current.rotation.x) * 0.05;
        stickyNoteRef.current.rotation.z += (targetRotationY - stickyNoteRef.current.rotation.z) * 0.05;
      }

      // Animate water droplets
      waterDropletsRef.current.forEach((droplet, i) => {
        // Floating effect
        droplet.position.y = 0.08 + Math.sin(time * 2 + i) * 0.01;
        
        // Subtle size pulsation
        const scale = 0.8 + Math.sin(time * 3 + i * 0.5) * 0.1;
        droplet.scale.setScalar(scale);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('touchmove', onTouchMove);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: '100%', 
        height: '100%', 
        minHeight: '400px',
        cursor: 'grab',
        background: 'linear-gradient(180deg, #fafafa 0%, #f0f0f0 100%)'
      }}
    >
      {!isLoaded && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#888'
        }}>
          Loading 3D...
        </div>
      )}
    </div>
  );
}
