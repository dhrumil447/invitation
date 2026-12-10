import { OrbitControls } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import GlbModel from './GlbModel';
import {
  AnimatedHorse3D,
  Dhol3D,
  IndianCharacter3D,
  TemplePillar3D,
} from './IndianProps3D';
import { weddingConfig } from '../config';

/**
 * Minimal Editorial Baraat Scene:
 * - Neutral stone architectural backdrop with two clean ivory pillars
 * - Groom on animated white horse, Dhol player, and Baraati dancers
 */
export default function BaraatScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <SceneCanvas
      camera={{ position: [2.1, 1.9, 4.9], fov: 40 }}
      className="w-full h-[280px] sm:h-[320px]"
      label="3D Baraat Procession"
    >
      <color attach="background" args={['#F2EFE9']} />
      <ambientLight intensity={0.8} color="#FAF9F6" />
      <directionalLight position={[4, 6, 4]} intensity={1.3} color="#fffaf0" castShadow={!isMobile} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#E7E3DC" roughness={0.9} />
      </mesh>

      {/* Minimal Architectural Pillars */}
      <TemplePillar3D position={[-1.7, 0, -1.5]} height={2.8} color="#B69A68" shaftColor="#FAF9F6" />
      <TemplePillar3D position={[1.7, 0, -1.5]} height={2.8} color="#B69A68" shaftColor="#FAF9F6" />

      {/* Horse + Groom */}
      <GlbModel
        url={weddingConfig.models.horse}
        position={[0, 0, 0]}
        fallback={<AnimatedHorse3D position={[0, 0, 0]} />}
      />
      <GlbModel
        url={weddingConfig.models.couple.groomGlb}
        position={[0, 0.85, -0.05]}
        scale={0.82}
        fallback={
          <IndianCharacter3D
            position={[0, 0.82, -0.05]}
            scale={0.82}
            variant="groom"
            primaryColor="#FAF9F6"
            accentColor="#B69A68"
            pose="sitting"
          />
        }
      />

      {/* Dhol Player */}
      <GlbModel
        url={weddingConfig.models.dholPlayer}
        position={[-1.2, 0, 0.6]}
        fallback={
          <group position={[-1.2, 0, 0.6]} rotation={[0, 0.3, 0]}>
            <IndianCharacter3D
              variant="dholPlayer"
              primaryColor="#292524"
              accentColor="#B69A68"
              pose="drumming"
            />
            <Dhol3D position={[0, 0.9, 0.34]} />
          </group>
        }
      />

      {/* Baraati Dancers */}
      <GlbModel
        url={weddingConfig.models.baraati}
        position={[1.2, 0, 0.6]}
        fallback={
          <IndianCharacter3D
            position={[1.2, 0, 0.6]}
            rotation={[0, -0.35, 0]}
            variant="baraati"
            primaryColor="#7f1d1d"
            accentColor="#B69A68"
            pose="dancing"
          />
        }
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.1}
      />
    </SceneCanvas>
  );
}
