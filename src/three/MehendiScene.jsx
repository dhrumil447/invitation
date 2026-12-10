import { OrbitControls } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import GlbModel from './GlbModel';
import { FallingPetals3D, IndianCharacter3D } from './IndianProps3D';
import { weddingConfig } from '../config';

/**
 * Minimal Botanical Mehendi Scene:
 * - Neutral stone studio floor with subtle floral petals
 * - Bride in restrained natural green + Mehendi artist
 */
export default function MehendiScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <SceneCanvas
      camera={{ position: [0, 1.7, 4.6], fov: 40 }}
      className="w-full h-[270px] sm:h-[320px]"
      label="3D Mehendi Ceremony"
    >
      <color attach="background" args={['#F2EFE9']} />
      <ambientLight intensity={0.85} color="#FAF9F6" />
      <directionalLight position={[3, 5, 4]} intensity={1.2} color="#fffaf0" castShadow={!isMobile} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[3.5, 32]} />
        <meshStandardMaterial color="#E7E3DC" roughness={0.9} />
      </mesh>

      {/* Minimal Botanical Pedestal Accent */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.3, 1.32, 48]} />
        <meshBasicMaterial color="#B69A68" transparent opacity={0.5} />
      </mesh>

      {/* Bride in Restrained Natural Green */}
      <GlbModel
        url={weddingConfig.models.couple.brideGlb}
        position={[-0.42, 0, 0]}
        fallback={
          <IndianCharacter3D
            position={[-0.42, 0, 0]}
            rotation={[0, 0.35, 0]}
            variant="bride"
            primaryColor="#166534"
            accentColor="#B69A68"
            pose="mehendi"
          />
        }
      />

      {/* Mehendi Artist */}
      <GlbModel
        url={weddingConfig.models.mehendiArtist}
        position={[0.45, 0, 0.15]}
        fallback={
          <IndianCharacter3D
            position={[0.45, 0, 0.15]}
            rotation={[0, -0.45, 0]}
            variant="mehendiArtist"
            primaryColor="#3f6212"
            accentColor="#E7E3DC"
            pose="mehendi"
          />
        }
      />

      <FallingPetals3D
        count={isMobile ? 8 : 14}
        spread={[3.2, 3, 2.5]}
        colors={['#4d7c0f', '#B69A68', '#FAF9F6']}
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
