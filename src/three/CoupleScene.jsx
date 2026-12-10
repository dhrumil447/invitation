import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import SceneCanvas from './SceneCanvas';
import GlbModel from './GlbModel';
import { IndianCharacter3D } from './IndianProps3D';
import { weddingConfig } from '../config';

function CoupleStudioContent() {
  const groomRef = useRef();
  const brideRef = useRef();
  const { camera } = useThree();
  const animatedRef = useRef(false);

  useEffect(() => {
    if (animatedRef.current) return;
    animatedRef.current = true;

    if (groomRef.current) {
      groomRef.current.position.x = -1.2;
      gsap.to(groomRef.current.position, {
        x: -0.56,
        duration: 1.6,
        ease: 'power2.out',
      });
    }
    if (brideRef.current) {
      brideRef.current.position.x = 1.2;
      gsap.to(brideRef.current.position, {
        x: 0.56,
        duration: 1.6,
        ease: 'power2.out',
      });
    }

    camera.position.set(0, 1.45, 4.6);
    gsap.to(camera.position, {
      z: 3.9,
      y: 1.32,
      duration: 2.0,
      ease: 'power2.out',
    });
  }, [camera]);

  useFrame(() => {
    camera.lookAt(0, 1.0, 0);
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const { couple } = weddingConfig.models;

  return (
    <>
      <color attach="background" args={['#202020']} />
      <ambientLight intensity={0.75} color="#FAF9F6" />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.35}
        color="#fffaf0"
        castShadow={!isMobile}
      />
      <directionalLight position={[-3, 3, 2]} intensity={0.45} color="#E7E3DC" />

      {/* Neutral Studio Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[3.2, 32]} />
        <meshStandardMaterial color="#1A1A1A" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 1.42, 48]} />
        <meshBasicMaterial color="#B69A68" transparent opacity={0.45} />
      </mesh>

      {/* Separate Groom (left) */}
      <group ref={groomRef} position={[-0.56, 0, 0]}>
        <GlbModel
          url={couple.groomGlb}
          scale={1}
          fallback={
            <IndianCharacter3D
              variant="groom"
              primaryColor="#FAF9F6"
              accentColor="#B69A68"
              pose="standing"
            />
          }
        />
      </group>

      {/* Separate Bride (right) */}
      <group ref={brideRef} position={[0.56, 0, 0]}>
        <GlbModel
          url={couple.brideGlb}
          scale={1}
          fallback={
            <IndianCharacter3D
              variant="bride"
              primaryColor="#7f1d1d"
              accentColor="#B69A68"
              pose="standing"
            />
          }
        />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.1}
        minAzimuthAngle={-0.45}
        maxAzimuthAngle={0.45}
      />
    </>
  );
}

/**
 * Fashion-editorial 3D studio scene with Groom & Bride side-by-side.
 */
export default function CoupleScene() {
  return (
    <SceneCanvas
      camera={{ position: [0, 1.45, 4.6], fov: 38 }}
      className="w-full h-[320px] sm:h-[380px]"
      label="3D Studio Portrait of Meet and Happy"
    >
      <CoupleStudioContent />
    </SceneCanvas>
  );
}
