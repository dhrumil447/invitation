import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import SceneCanvas from './SceneCanvas';
import GlbModel from './GlbModel';
import { GaneshaIdol3D } from './IndianProps3D';
import { weddingConfig } from '../config';

function GaneshaCameraRig() {
  const { camera } = useThree();
  const doneRef = useRef(false);

  useEffect(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    camera.position.set(0, 1.45, 4.6);
    gsap.to(camera.position, {
      z: 3.7,
      y: 1.32,
      duration: 2.6,
      ease: 'power2.out',
    });
  }, [camera]);

  useFrame(() => {
    camera.lookAt(0, 0.98, 0);
  });

  return null;
}

/**
 * Refined monochrome/champagne-gold 3D Ganesha sculpture for the minimal Hero.
 */
export default function GaneshaScene({ eager = true }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <SceneCanvas
      eager={eager}
      camera={{ position: [0, 1.45, 4.6], fov: 38 }}
      className="w-full h-[200px] sm:h-[230px]"
      label="3D Lord Ganesha Sculpture"
    >
      <GaneshaCameraRig />
      <ambientLight intensity={0.75} color="#FAF9F6" />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.35}
        color="#fff8ec"
        castShadow={!isMobile}
      />
      <directionalLight position={[-3, 3, -2]} intensity={0.5} color="#B69A68" />

      {/* Minimal Matte Pedestal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[1.6, 32]} />
        <meshStandardMaterial color="#EFECE6" roughness={0.9} />
      </mesh>

      <GlbModel
        url={weddingConfig.models.ganesha.glb}
        scale={1.2}
        position={[0, 0.02, 0]}
        fallback={<GaneshaIdol3D position={[0, 0.02, 0]} scale={0.95} />}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.1}
        minAzimuthAngle={-0.4}
        maxAzimuthAngle={0.4}
      />
    </SceneCanvas>
  );
}
