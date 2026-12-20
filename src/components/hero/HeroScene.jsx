import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Float, Sparkles } from '@react-three/drei';
import FloatingBlock from './FloatingBlock';

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-36 h-36 rounded-2xl bg-[#102B1B]/60 border border-[#00C878]/40 flex items-center justify-center shadow-[0_0_50px_rgba(0,200,120,0.3)]">
            <span className="font-mono-tech text-xs text-[#B6FF5C]">3D READY</span>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function HeroScene({ activeIndex = 0, onCycle }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <SceneErrorBoundary>
      <div
        className="w-full h-full min-h-[190px] sm:min-h-[280px]"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 85% at 50% 48%, #000 62%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 88% 85% at 50% 48%, #000 62%, transparent 100%)',
        }}
      >
        <Canvas
          shadows
          dpr={[1, isMobile ? 1.5 : 2]}
          camera={{ position: [0, 0, isMobile ? 5.5 : 5.0], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.1} color="#ffffff" />
          <directionalLight
            position={[5, 7, 5]}
            intensity={2.2}
            color="#F3F7F2"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-3.5, -1.5, 3]} intensity={2.4} color="#00C878" distance={10} />
          <pointLight position={[3, 2.5, -2]} intensity={1.8} color="#B6FF5C" distance={10} />

          <Suspense fallback={null}>
            <Float speed={1.2} rotationIntensity={0} floatIntensity={0.18}>
              <FloatingBlock
                isMobile={isMobile}
                activeIndex={activeIndex}
                onCycle={onCycle}
              />
            </Float>

            <Sparkles
              count={isMobile ? 28 : 55}
              scale={[7, 5, 4]}
              size={isMobile ? 2.5 : 3.2}
              speed={0.35}
              opacity={0.7}
              color="#B6FF5C"
            />

            <ContactShadows
              position={[0, -1.42, 0]}
              opacity={0.42}
              scale={5.2}
              blur={2.8}
              far={4}
              color="#00C878"
            />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
