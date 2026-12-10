import { OrbitControls } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import GlbModel from './GlbModel';
import {
  BrassKalash3D,
  HavanKund3D,
  IndianCharacter3D,
  MarigoldGarland3D,
  TemplePillar3D,
} from './IndianProps3D';
import { weddingConfig } from '../config';

/**
 * Minimal Luxury Shubh Vivah Mandap:
 * - Four clean ivory & champagne-gold mandap pillars, white floral garlands
 * - Central Havan Kund with gentle fire, Brass Kalash
 * - Seated Bride, Groom, and Priest
 */
export default function ShubhVivahScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const { couple, priest } = weddingConfig.models;

  return (
    <SceneCanvas
      camera={{ position: [2.4, 2.05, 4.9], fov: 40 }}
      className="w-full h-[300px] sm:h-[340px]"
      label="3D Minimal Luxury Wedding Mandap"
    >
      <color attach="background" args={['#1C1C1C']} />
      <ambientLight intensity={0.6} color="#FAF9F6" />
      <directionalLight position={[3, 6, 4]} intensity={1.25} color="#fff7e6" castShadow={!isMobile} />

      {/* Matte Mandap Platform */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[3.9, 0.16, 3.9]} />
        <meshStandardMaterial color="#262626" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[5.5, 32]} />
        <meshStandardMaterial color="#171717" roughness={0.95} />
      </mesh>

      {/* Four Ivory & Champagne Pillars */}
      <TemplePillar3D position={[-1.55, 0.16, -1.55]} height={2.75} color="#B69A68" shaftColor="#FAF9F6" />
      <TemplePillar3D position={[1.55, 0.16, -1.55]} height={2.75} color="#B69A68" shaftColor="#FAF9F6" />
      <TemplePillar3D position={[-1.55, 0.16, 1.55]} height={2.75} color="#B69A68" shaftColor="#FAF9F6" />
      <TemplePillar3D position={[1.55, 0.16, 1.55]} height={2.75} color="#B69A68" shaftColor="#FAF9F6" />

      {/* Minimal White Floral Garlands */}
      <MarigoldGarland3D
        start={[-1.55, 2.85, 1.55]}
        end={[1.55, 2.85, 1.55]}
        sag={0.28}
        colors={['#FAF9F6', '#E7E3DC', '#B69A68']}
      />
      <MarigoldGarland3D
        start={[-1.55, 2.85, -1.55]}
        end={[1.55, 2.85, -1.55]}
        sag={0.28}
        colors={['#FAF9F6', '#E7E3DC', '#B69A68']}
      />

      {/* Sacred Havan Kund */}
      <HavanKund3D position={[0, 0.16, 0]} />

      {/* Seated Groom & Bride */}
      <GlbModel
        url={couple.groomGlb}
        position={[-0.92, 0.16, -0.2]}
        fallback={
          <IndianCharacter3D
            position={[-0.92, 0.16, -0.2]}
            rotation={[0, 1.2, 0]}
            variant="groom"
            primaryColor="#FAF9F6"
            accentColor="#B69A68"
            pose="sitting"
          />
        }
      />
      <GlbModel
        url={couple.brideGlb}
        position={[-0.92, 0.16, 0.52]}
        fallback={
          <IndianCharacter3D
            position={[-0.92, 0.16, 0.52]}
            rotation={[0, 1.0, 0]}
            variant="bride"
            primaryColor="#7f1d1d"
            accentColor="#B69A68"
            pose="sitting"
          />
        }
      />

      {/* Priest */}
      <GlbModel
        url={priest}
        position={[0.92, 0.16, 0.1]}
        fallback={
          <IndianCharacter3D
            position={[0.92, 0.16, 0.1]}
            rotation={[0, -1.45, 0]}
            variant="priest"
            primaryColor="#FAF9F6"
            accentColor="#B69A68"
            pose="sitting"
          />
        }
      />

      <BrassKalash3D position={[0, 0.16, -0.82]} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.1}
      />
    </SceneCanvas>
  );
}
