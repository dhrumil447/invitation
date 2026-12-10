import { OrbitControls } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import GlbModel from './GlbModel';
import {
  FallingPetals3D,
  IndianCharacter3D,
  TurmericBowl3D,
} from './IndianProps3D';
import { weddingConfig } from '../config';

/**
 * Minimal Haldi Scene:
 * - Neutral warm ivory studio floor, brass turmeric bowls, subtle yellow petals
 * - Bride & Groom in restrained yellow traditional attire
 */
export default function HaldiScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <SceneCanvas
      camera={{ position: [0, 1.7, 4.6], fov: 40 }}
      className="w-full h-[260px] sm:h-[300px]"
      label="3D Haldi Ceremony"
    >
      <color attach="background" args={['#F5F3ED']} />
      <ambientLight intensity={0.85} color="#FAF9F6" />
      <directionalLight position={[3, 5, 4]} intensity={1.25} color="#fffbeb" castShadow={!isMobile} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[3.5, 32]} />
        <meshStandardMaterial color="#EAE6DD" roughness={0.9} />
      </mesh>

      <GlbModel
        url={weddingConfig.models.couple.groomGlb}
        position={[-0.5, 0, 0]}
        fallback={
          <IndianCharacter3D
            position={[-0.5, 0, 0]}
            rotation={[0, 0.25, 0]}
            variant="groom"
            primaryColor="#eab308"
            accentColor="#FAF9F6"
            pose="standing"
          />
        }
      />

      <GlbModel
        url={weddingConfig.models.couple.brideGlb}
        position={[0.5, 0, 0]}
        fallback={
          <IndianCharacter3D
            position={[0.5, 0, 0]}
            rotation={[0, -0.25, 0]}
            variant="bride"
            primaryColor="#ca8a04"
            accentColor="#FAF9F6"
            pose="standing"
          />
        }
      />

      {/* Brass Turmeric Bowls */}
      <TurmericBowl3D position={[-0.28, 0, 0.72]} />
      <TurmericBowl3D position={[0.28, 0, 0.72]} />

      <FallingPetals3D
        count={isMobile ? 8 : 14}
        spread={[3.2, 3, 2.5]}
        colors={['#eab308', '#facc15', '#FAF9F6']}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.1}
      />
    </SceneCanvas>
  );
}
