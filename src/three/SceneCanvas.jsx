import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function isWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Performance-optimized R3F Canvas wrapper:
 * - Lazy-mounts only when near viewport via IntersectionObserver
 * - Pauses rendering when scrolled offscreen or tab is hidden
 * - Adaptive DPR ([1, 1.5] mobile, [1, 2] desktop)
 * - WebGL support detection + ErrorBoundary + Suspense loading skeleton
 */
export default function SceneCanvas({
  children,
  camera = { position: [0, 1.8, 5.5], fov: 42 },
  className = 'w-full h-[320px]',
  fallback = null,
  eager = false,
  label = '3D Wedding Scene',
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [inView, setInView] = useState(eager);
  const [isVisible, setIsVisible] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [webglOk] = useState(() => isWebGLAvailable());
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true);
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglOk) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        {fallback || (
          <div className="text-xs text-gold-pale/70 text-center px-4">
            3D WebGL preview unavailable on this device.
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label={label}
      className={`relative overflow-hidden ${className}`}
    >
      {!inView ? (
        <div className="w-full h-full flex items-center justify-center bg-ivory/80">
          <div className="w-8 h-8 rounded-full border border-hairline border-t-ink animate-spin" />
        </div>
      ) : (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center bg-ivory/80">
                <div className="w-8 h-8 rounded-full border border-hairline border-t-ink animate-spin" />
              </div>
            }
          >
            <Canvas
              shadows={!isMobile}
              dpr={isMobile ? [1, 1.5] : [1, 2]}
              camera={camera}
              frameloop={
                tabHidden || !isVisible
                  ? 'never'
                  : prefersReduced
                    ? 'demand'
                    : 'always'
              }
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
              }}
            >
              {children}
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
