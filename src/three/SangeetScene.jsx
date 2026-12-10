import { OrbitControls } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import GlbModel from './GlbModel';
import { Dhol3D, IndianCharacter3D } from './IndianProps3D';
import { weddingConfig } from '../config';

/**
 * Minimal Editorial Sangeet Stage:
 * - Matte charcoal architectural stage with restrained champagne rim light
 * - Bride & Groom, Dhol player, and separate dancer models
 */
export default function SangeetScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <SceneCanvas
      camera={{ position: [0, 1.85, 5.2], fov: 40 }}
      className="w-full h-[260px] sm:h-[300px]"
      label="3D Sangeet Musical Stage"
    >
      <color attach="background" args={['#1A1A1A']} />
      <ambientLight intensity={0.65} color="#FAF9F6" />
      <directionalLight position={[2, 5, 4]} intensity={1.3} color="#fff7e6" castShadow={!isMobile} />
      <spotLight position={[0, 4.5, 1.5]} angle={0.5} penumbra={0.8} intensity={1.4} color="#B69A68" />

      {/* Minimal Architectural Stage */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[2.3, 2.4, 0.16, 48]} />
        <meshStandardMaterial color="#121212" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.165, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.22, 2.25, 48]} />
        <meshBasicMaterial color="#B69A68" transparent opacity={0.6} />
      </mesh>

      {/* Couple on Stage */}
      <IndianCharacter3D
        position={[-0.42, 0.16, -0.15]}
        variant="groom"
        primaryColor="#27272a"
        accentColor="#B69A68"
        pose="dancing"
      />
      <IndianCharacter3D
        position={[0.42, 0.16, -0.15]}
        variant="bride"
        primaryColor="#881337"
        accentColor="#B69A68"
        pose="dancing"
      />

      {/* Separate Dancer */}
      <GlbModel
        url={weddingConfig.models.dancers}
        position={[-1.3, 0.16, 0.35]}
        fallback={
          <IndianCharacter3D
            position={[-1.3, 0.16, 0.35]}
            rotation={[0, 0.4, 0]}
            variant="dancer"
            primaryColor="#44403c"
            accentColor="#B69A68"
            pose="dancing"
          />
        }
      />

      {/* Dhol Player & Dhol */}
      <GlbModel
        url={weddingConfig.models.dholPlayer}
        position={[1.3, 0.16, 0.35]}
        fallback={
          <group position={[1.3, 0.16, 0.35]} rotation={[0, -0.4, 0]}>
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

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.1}
      />
    </SceneCanvas>
  );
}
