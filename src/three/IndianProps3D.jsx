import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ============================================================================
 * ARCHITECTURAL & DECORATIVE 3D INDIAN WEDDING PROPS
 * ============================================================================ */

export function TemplePillar3D({
  position = [0, 0, 0],
  height = 3.2,
  color = '#d4a84b',
  shaftColor = '#f2e6d0',
}) {
  return (
    <group position={position}>
      {/* Stepped Base */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.24, 0.56]} />
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.26, 0.14, 16]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Fluted Shaft */}
      <mesh position={[0, height / 2 + 0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.19, height - 0.5, 16]} />
        <meshStandardMaterial color={shaftColor} roughness={0.55} metalness={0.1} />
      </mesh>
      {/* Decorative Gold Rings */}
      <mesh position={[0, height * 0.45, 0]}>
        <torusGeometry args={[0.18, 0.03, 10, 20]} />
        <meshStandardMaterial color={color} metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Capital */}
      <mesh position={[0, height - 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.16, 0.22, 16]} />
        <meshStandardMaterial color={color} metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0, height + 0.12, 0]} castShadow>
        <boxGeometry args={[0.54, 0.14, 0.54]} />
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function DiyaFlame3D({ position = [0, 0, 0], scale = 1, light = true }) {
  const flameRef = useRef();

  useFrame(({ clock }) => {
    if (!flameRef.current) return;
    const t = clock.getElapsedTime();
    flameRef.current.scale.y = 1 + Math.sin(t * 9 + position[0]) * 0.14;
    flameRef.current.scale.x = 1 + Math.cos(t * 7 + position[2]) * 0.08;
    flameRef.current.rotation.z = Math.sin(t * 6) * 0.08;
  });

  return (
    <group position={position} scale={scale}>
      {/* Brass Diya Bowl */}
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.08, 0.08, 16]} />
        <meshStandardMaterial color="#d4a84b" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Oil */}
      <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial color="#78350f" roughness={0.3} />
      </mesh>
      {/* Animated Flame */}
      <mesh ref={flameRef} position={[0, 0.16, 0]}>
        <coneGeometry args={[0.045, 0.16, 12]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f97316"
          emissiveIntensity={2.6}
          roughness={0.2}
        />
      </mesh>
      {light && (
        <pointLight
          position={[0, 0.25, 0]}
          color="#ffaa44"
          intensity={0.9}
          distance={3.2}
          decay={2}
        />
      )}
    </group>
  );
}

export function MarigoldGarland3D({
  start = [-1.5, 2.8, 0],
  end = [1.5, 2.8, 0],
  sag = 0.45,
  count = 13,
  colors = ['#f59e0b', '#fbbf24', '#ea580c'],
}) {
  const spheres = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = THREE.MathUtils.lerp(start[0], end[0], t);
      const z = THREE.MathUtils.lerp(start[2], end[2], t);
      const y =
        THREE.MathUtils.lerp(start[1], end[1], t) - Math.sin(t * Math.PI) * sag;
      items.push({
        pos: [x, y, z],
        color: colors[i % colors.length],
        size: i % 2 === 0 ? 0.085 : 0.07,
      });
    }
    return items;
  }, [start, end, sag, count, colors]);

  return (
    <group>
      {spheres.map((s, idx) => (
        <mesh key={idx} position={s.pos}>
          <dodecahedronGeometry args={[s.size, 0]} />
          <meshStandardMaterial color={s.color} roughness={0.65} />
        </mesh>
      ))}
    </group>
  );
}

export function FallingPetals3D({
  count = 24,
  spread = [5, 4, 4],
  colors = ['#e11d48', '#f59e0b', '#fbbf24', '#fb7185'],
}) {
  const groupRef = useRef();

  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * spread[0],
      y: Math.random() * spread[1],
      z: (Math.random() - 0.5) * spread[2],
      speed: 0.35 + Math.random() * 0.4,
      sway: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
    }));
  }, [count, spread, colors]);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((mesh, i) => {
      const p = petals[i];
      mesh.position.y -= p.speed * delta;
      mesh.position.x += Math.sin(t * 1.5 + p.sway) * 0.004;
      mesh.rotation.x += delta * 0.9;
      mesh.rotation.y += delta * 1.1;
      if (mesh.position.y < -0.4) {
        mesh.position.y = spread[1];
      }
    });
  });

  return (
    <group ref={groupRef}>
      {petals.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <planeGeometry args={[0.09, 0.06]} />
          <meshStandardMaterial
            color={p.color}
            side={THREE.DoubleSide}
            roughness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

export function IncenseSmoke3D({ position = [0, 0.4, 0], count = 10 }) {
  const groupRef = useRef();

  const puffs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        offset: i / count,
        drift: (Math.random() - 0.5) * 0.18,
      })),
    [count]
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((mesh, i) => {
      const progress = (t * 0.28 + puffs[i].offset) % 1;
      mesh.position.y = progress * 1.5;
      mesh.position.x = Math.sin(progress * 5 + i) * 0.08 + puffs[i].drift * progress;
      const scale = 0.5 + progress * 1.4;
      mesh.scale.setScalar(scale);
      mesh.material.opacity = (1 - progress) * 0.22;
    });
  });

  return (
    <group ref={groupRef} position={position}>
      {puffs.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshBasicMaterial color="#f5e6d3" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

export function BrassKalash3D({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Brass Pot */}
      <mesh position={[0, 0.14, 0]} castShadow>
        <sphereGeometry args={[0.14, 16, 14]} />
        <meshStandardMaterial color="#d4a84b" metalness={0.82} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.09, 0.07, 0.08, 16]} />
        <meshStandardMaterial color="#d4a84b" metalness={0.82} roughness={0.22} />
      </mesh>
      {/* Mango Leaves */}
      {[-0.35, 0, 0.35, -0.18, 0.18].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.sin(ang) * 0.08, 0.35, Math.cos(ang) * 0.06 - 0.03]}
          rotation={[0.3, ang, ang * 0.6]}
        >
          <coneGeometry args={[0.03, 0.16, 6]} />
          <meshStandardMaterial color="#15803d" roughness={0.6} />
        </mesh>
      ))}
      {/* Coconut */}
      <mesh position={[0, 0.37, 0]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#78350f" roughness={0.85} />
      </mesh>
    </group>
  );
}

export function HavanKund3D({ position = [0, 0, 0] }) {
  const fireRef = useRef();

  useFrame(({ clock }) => {
    if (!fireRef.current) return;
    const t = clock.getElapsedTime();
    fireRef.current.children.forEach((f, idx) => {
      f.scale.y = 1 + Math.sin(t * 8 + idx * 1.4) * 0.22;
      f.rotation.y = t * 1.5 + idx;
    });
  });

  return (
    <group position={position}>
      {/* Stepped Copper/Stone Base */}
      <mesh position={[0, 0.06, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.92, 0.12, 0.92]} />
        <meshStandardMaterial color="#9a3412" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.17, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.72, 0.12, 0.72]} />
        <meshStandardMaterial color="#b45309" metalness={0.4} roughness={0.5} />
      </mesh>
      {/* Sacred Fire */}
      <group ref={fireRef} position={[0, 0.28, 0]}>
        <mesh position={[0, 0.12, 0]}>
          <coneGeometry args={[0.14, 0.36, 10]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f97316"
            emissiveIntensity={2.5}
          />
        </mesh>
        <mesh position={[-0.1, 0.08, 0.06]}>
          <coneGeometry args={[0.09, 0.24, 8]} />
          <meshStandardMaterial
            color="#fde047"
            emissive="#ea580c"
            emissiveIntensity={2.2}
          />
        </mesh>
        <mesh position={[0.1, 0.08, -0.05]}>
          <coneGeometry args={[0.09, 0.25, 8]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#dc2626"
            emissiveIntensity={2.0}
          />
        </mesh>
      </group>
      <pointLight
        position={[0, 0.6, 0]}
        color="#ff8c2a"
        intensity={2.2}
        distance={5}
        decay={2}
      />
      <IncenseSmoke3D position={[0, 0.55, 0]} count={8} />
    </group>
  );
}

export function Dhol3D({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.56, 18]} />
        <meshStandardMaterial color="#991b1b" roughness={0.45} metalness={0.15} />
      </mesh>
      {/* Drum Heads */}
      <mesh position={[-0.29, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.23, 0.23, 0.03, 18]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.7} />
      </mesh>
      <mesh position={[0.29, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.23, 0.23, 0.03, 18]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.7} />
      </mesh>
      {/* Gold Bands */}
      <mesh position={[-0.24, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.225, 0.015, 8, 24]} />
        <meshStandardMaterial color="#d4a84b" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0.24, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.225, 0.015, 8, 24]} />
        <meshStandardMaterial color="#d4a84b" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function TurmericBowl3D({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.07, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.11, 0.14, 18]} />
        <meshStandardMaterial color="#d4a84b" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.17, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#eab308" roughness={0.9} />
      </mesh>
    </group>
  );
}

export function Rangoli3D({ position = [0, 0.01, 0], scale = 1 }) {
  return (
    <group position={position} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
      <mesh>
        <ringGeometry args={[0.75, 0.95, 24]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.002]}>
        <ringGeometry args={[0.45, 0.72, 16]} />
        <meshStandardMaterial color="#e11d48" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.004]}>
        <ringGeometry args={[0.2, 0.42, 12]} />
        <meshStandardMaterial color="#16a34a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.006]}>
        <circleGeometry args={[0.18, 16]} />
        <meshStandardMaterial color="#fde047" roughness={0.8} />
      </mesh>
    </group>
  );
}

export function DecorativeUmbrella3D({
  position = [0, 0, 0],
  color = '#be123c',
  accent = '#fbbf24',
}) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.04, 2.6, 10]} />
        <meshStandardMaterial color="#d4a84b" metalness={0.75} roughness={0.3} />
      </mesh>
      {/* Canopy */}
      <mesh position={[0, 2.55, 0]} castShadow>
        <coneGeometry args={[0.85, 0.42, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* Gold Trim */}
      <mesh position={[0, 2.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.025, 8, 24]} />
        <meshStandardMaterial color={accent} metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ============================================================================
 * PROCEDURAL 3D INDIAN CHARACTERS (USED AS FALLBACK WHEN .GLB IS MISSING)
 * ============================================================================ */

export function GaneshaIdol3D({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.position.y =
      position[1] + Math.sin(clock.getElapsedTime() * 1.3) * 0.04;
  });

  const goldMat = { color: '#eab308', metalness: 0.78, roughness: 0.24 };
  const crownMat = { color: '#f59e0b', metalness: 0.85, roughness: 0.2 };

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Lotus Pedestal */}
      <mesh position={[0, 0.14, 0]} castShadow>
        <cylinderGeometry args={[0.68, 0.82, 0.24, 20]} />
        <meshStandardMaterial color="#b45309" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <torusGeometry args={[0.58, 0.08, 10, 24]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Seated Body */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <sphereGeometry args={[0.46, 20, 18]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Crossed Legs */}
      <mesh position={[-0.28, 0.44, 0.22]} rotation={[0, 0.4, 0.2]}>
        <capsuleGeometry args={[0.14, 0.32, 8, 12]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      <mesh position={[0.28, 0.44, 0.22]} rotation={[0, -0.4, -0.2]}>
        <capsuleGeometry args={[0.14, 0.32, 8, 12]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.32, 0.04]} castShadow>
        <sphereGeometry args={[0.31, 20, 18]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Ears */}
      <mesh position={[-0.34, 1.32, -0.02]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[0.22, 0.36, 0.06]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      <mesh position={[0.34, 1.32, -0.02]} rotation={[0, -0.25, 0]}>
        <boxGeometry args={[0.22, 0.36, 0.06]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Curved Trunk */}
      <mesh position={[0, 1.15, 0.3]} rotation={[0.4, 0, -0.2]}>
        <capsuleGeometry args={[0.075, 0.32, 8, 12]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Mukut / Crown */}
      <mesh position={[0, 1.72, 0.02]} castShadow>
        <coneGeometry args={[0.22, 0.42, 16]} />
        <meshStandardMaterial {...crownMat} />
      </mesh>
      {/* Four Arms */}
      <mesh position={[-0.45, 0.88, 0.1]} rotation={[0, 0, 0.55]}>
        <capsuleGeometry args={[0.08, 0.36, 8, 10]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      <mesh position={[0.45, 0.88, 0.1]} rotation={[0, 0, -0.55]}>
        <capsuleGeometry args={[0.08, 0.36, 8, 10]} />
        <meshStandardMaterial {...goldMat} />
      </mesh>
      {/* Glowing Aura Ring Behind Head */}
      <mesh position={[0, 1.35, -0.28]}>
        <torusGeometry args={[0.68, 0.03, 12, 36]} />
        <meshStandardMaterial
          color="#fde047"
          emissive="#f59e0b"
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
}

export function IndianCharacter3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  variant = 'groom', // 'groom' | 'bride' | 'dancer' | 'dholPlayer' | 'priest' | 'mehendiArtist' | 'baraati'
  primaryColor,
  accentColor = '#d4a84b',
  pose = 'standing', // 'standing' | 'dancing' | 'sitting' | 'drumming' | 'mehendi'
}) {
  const groupRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  const resolvedPrimary =
    primaryColor ||
    (variant === 'groom'
      ? '#f5ead6'
      : variant === 'bride'
        ? '#9f1239'
        : variant === 'priest'
          ? '#f97316'
          : variant === 'mehendiArtist'
            ? '#15803d'
            : '#b45309');

  const isFemale = variant === 'bride' || variant === 'mehendiArtist' || variant === 'dancer';

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;

    if (pose === 'dancing') {
      groupRef.current.position.y =
        position[1] + Math.abs(Math.sin(t * 4.5 + position[0])) * 0.08;
      groupRef.current.rotation.z = Math.sin(t * 3 + position[0]) * 0.06;
      if (leftArmRef.current)
        leftArmRef.current.rotation.z = 0.7 + Math.sin(t * 5) * 0.45;
      if (rightArmRef.current)
        rightArmRef.current.rotation.z = -0.7 - Math.cos(t * 5) * 0.45;
    } else if (pose === 'drumming') {
      if (leftArmRef.current)
        leftArmRef.current.rotation.x = -0.6 + Math.sin(t * 10) * 0.35;
      if (rightArmRef.current)
        rightArmRef.current.rotation.x = -0.6 + Math.cos(t * 10) * 0.35;
    } else if (pose === 'mehendi') {
      if (rightArmRef.current)
        rightArmRef.current.rotation.x = -0.7 + Math.sin(t * 2.5) * 0.14;
      if (leftArmRef.current)
        leftArmRef.current.rotation.x = -0.45 + Math.cos(t * 2.2) * 0.08;
    } else {
      // Subtle breathing/hand gesture
      if (rightArmRef.current)
        rightArmRef.current.rotation.z = -0.25 + Math.sin(t * 1.6) * 0.05;
    }
  });

  const yOffset = pose === 'sitting' ? -0.35 : 0;

  return (
    <group
      ref={groupRef}
      position={[position[0], position[1] + yOffset, position[2]]}
      rotation={rotation}
      scale={scale}
    >
      {/* Legs / Lehenga Skirt */}
      {isFemale ? (
        <mesh position={[0, 0.48, 0]} castShadow>
          <coneGeometry args={[0.36, 0.96, 18]} />
          <meshStandardMaterial color={resolvedPrimary} roughness={0.6} />
        </mesh>
      ) : (
        <>
          <mesh position={[-0.1, 0.38, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.56, 6, 10]} />
            <meshStandardMaterial color="#f5f0e6" roughness={0.7} />
          </mesh>
          <mesh position={[0.1, 0.38, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.56, 6, 10]} />
            <meshStandardMaterial color="#f5f0e6" roughness={0.7} />
          </mesh>
        </>
      )}

      {/* Torso / Sherwani or Choli */}
      <mesh position={[0, 1.04, 0]} castShadow>
        <capsuleGeometry args={[0.16, 0.38, 8, 14]} />
        <meshStandardMaterial color={resolvedPrimary} roughness={0.55} />
      </mesh>

      {/* Gold Dupatta / Stole */}
      <mesh position={[0.14, 1.04, 0.06]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.07, 0.65, 0.16]} />
        <meshStandardMaterial color={accentColor} metalness={0.45} roughness={0.35} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.48, 0]} castShadow>
        <sphereGeometry args={[0.14, 16, 14]} />
        <meshStandardMaterial color="#d49b72" roughness={0.65} />
      </mesh>

      {/* Safa / Pagdi for Groom or Dupatta Veil for Bride */}
      {variant === 'groom' && (
        <group position={[0, 1.59, 0]}>
          <mesh>
            <cylinderGeometry args={[0.15, 0.16, 0.14, 16]} />
            <meshStandardMaterial color="#be123c" roughness={0.5} />
          </mesh>
          <mesh position={[0.04, 0.12, 0.08]} rotation={[0.2, 0, -0.2]}>
            <coneGeometry args={[0.04, 0.18, 8]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
      )}
      {variant === 'bride' && (
        <mesh position={[0, 1.54, -0.05]}>
          <sphereGeometry args={[0.16, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial color="#be123c" roughness={0.55} />
        </mesh>
      )}

      {/* Arms */}
      <mesh
        ref={leftArmRef}
        position={[-0.22, 1.12, 0]}
        rotation={[0, 0, 0.25]}
        castShadow
      >
        <capsuleGeometry args={[0.05, 0.34, 6, 10]} />
        <meshStandardMaterial color={resolvedPrimary} roughness={0.6} />
      </mesh>
      <mesh
        ref={rightArmRef}
        position={[0.22, 1.12, 0]}
        rotation={[0, 0, -0.25]}
        castShadow
      >
        <capsuleGeometry args={[0.05, 0.34, 6, 10]} />
        <meshStandardMaterial color={resolvedPrimary} roughness={0.6} />
      </mesh>
    </group>
  );
}

export function AnimatedHorse3D({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const leg1 = useRef();
  const leg2 = useRef();
  const leg3 = useRef();
  const leg4 = useRef();
  const bodyRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 4;
    if (leg1.current) leg1.current.rotation.x = Math.sin(t) * 0.35;
    if (leg2.current) leg2.current.rotation.x = -Math.sin(t) * 0.35;
    if (leg3.current) leg3.current.rotation.x = -Math.sin(t) * 0.35;
    if (leg4.current) leg4.current.rotation.x = Math.sin(t) * 0.35;
    if (bodyRef.current)
      bodyRef.current.position.y = Math.abs(Math.sin(t)) * 0.03;
  });

  return (
    <group position={position} rotation={rotation}>
      <group ref={bodyRef}>
        {/* White Horse Torso */}
        <mesh position={[0, 0.95, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <capsuleGeometry args={[0.28, 0.85, 8, 16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        {/* Ceremonial Red & Gold Saddle Cloth */}
        <mesh position={[0, 1.02, 0]} castShadow>
          <boxGeometry args={[0.58, 0.28, 0.56]} />
          <meshStandardMaterial color="#9f1239" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.17, 0]}>
          <boxGeometry args={[0.42, 0.05, 0.42]} />
          <meshStandardMaterial color="#d4a84b" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Neck & Head */}
        <mesh position={[0, 1.32, 0.52]} rotation={[0.55, 0, 0]} castShadow>
          <capsuleGeometry args={[0.14, 0.48, 8, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.56, 0.72]} rotation={[1.1, 0, 0]} castShadow>
          <capsuleGeometry args={[0.11, 0.28, 8, 12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        {/* Gold Head Plume */}
        <mesh position={[0, 1.72, 0.68]}>
          <coneGeometry args={[0.05, 0.16, 8]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Four Animated Legs */}
        <mesh ref={leg1} position={[-0.16, 0.45, 0.36]} castShadow>
          <capsuleGeometry args={[0.06, 0.68, 6, 10]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        <mesh ref={leg2} position={[0.16, 0.45, 0.36]} castShadow>
          <capsuleGeometry args={[0.06, 0.68, 6, 10]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        <mesh ref={leg3} position={[-0.16, 0.45, -0.36]} castShadow>
          <capsuleGeometry args={[0.06, 0.68, 6, 10]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        <mesh ref={leg4} position={[0.16, 0.45, -0.36]} castShadow>
          <capsuleGeometry args={[0.06, 0.68, 6, 10]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
