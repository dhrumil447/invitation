import { useEffect, useMemo, useState } from 'react';
import { useAnimations, useGLTF } from '@react-three/drei';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';

// Module-level cache of GLB existence checks so each path is probed once
const glbAvailabilityCache = new Map();

function checkGlbExists(url) {
  if (!url) return Promise.resolve(false);
  if (glbAvailabilityCache.has(url)) return glbAvailabilityCache.get(url);

  const promise = fetch(url, { method: 'HEAD' })
    .then((res) => {
      if (!res.ok) return false;
      const ct = res.headers.get('content-type') || '';
      // Vite SPA fallback returns text/html for missing files
      if (ct.includes('text/html')) return false;
      return true;
    })
    .catch(() => false);

  glbAvailabilityCache.set(url, promise);
  return promise;
}

function LoadedGlb({ url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const gltf = useGLTF(url, true);
  const clonedScene = useMemo(() => cloneSkeleton(gltf.scene), [gltf.scene]);
  const { actions } = useAnimations(gltf.animations, clonedScene);

  useEffect(() => {
    clonedScene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [clonedScene]);

  useEffect(() => {
    const firstAction = Object.values(actions || {})[0];
    if (firstAction) {
      firstAction.reset().fadeIn(0.3).play();
      return () => {
        firstAction.fadeOut(0.2);
      };
    }
  }, [actions]);

  return (
    <primitive
      object={clonedScene}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
}

/**
 * Smart GLB loader with Draco support, skeleton cloning, animation playback,
 * and automatic procedural 3D fallback when the .glb file is not yet present.
 */
export default function GlbModel({
  url,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  fallback = null,
}) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let mounted = true;
    checkGlbExists(url).then((ok) => {
      if (mounted) setAvailable(ok);
    });
    return () => {
      mounted = false;
    };
  }, [url]);

  if (!available) {
    return fallback;
  }

  return (
    <LoadedGlb
      url={url}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
}
