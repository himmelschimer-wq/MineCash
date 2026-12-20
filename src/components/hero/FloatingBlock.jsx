import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { loadMinecraftItemTextures } from '../../utils/spriteTextures';

const DEPTH_LAYERS = [-0.07, -0.042, -0.014, 0.014, 0.042, 0.07];

export default function FloatingBlock({ isMobile = false, activeIndex = 0, onCycle }) {
  const groupRef = useRef();
  const crystalRefs = useRef([]);
  const [items, setItems] = useState([]);
  const lastInteractionRef = useRef(0);
  const spinBoostRef = useRef(0);
  const popScaleRef = useRef(1);

  useEffect(() => {
    let mounted = true;
    loadMinecraftItemTextures().then((loaded) => {
      if (mounted && loaded.length > 0) {
        setItems(loaded);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Track user clicks/keys so auto-switching only runs when idle
  useEffect(() => {
    const markActive = () => {
      lastInteractionRef.current = performance.now();
    };
    window.addEventListener('pointerdown', markActive, { passive: true });
    window.addEventListener('keydown', markActive, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', markActive);
      window.removeEventListener('keydown', markActive);
    };
  }, []);

  // Auto-cycle textures when user hasn't clicked anything
  useEffect(() => {
    if (items.length === 0) return undefined;
    const interval = setInterval(() => {
      const idleMs = performance.now() - lastInteractionRef.current;
      if (idleMs >= 2400 && onCycle) {
        onCycle(items.length);
      }
    }, 3400);
    return () => clearInterval(interval);
  }, [items.length, onCycle]);

  // Trigger spin & pop whenever activeIndex changes
  useEffect(() => {
    spinBoostRef.current = Math.PI * 1.15;
    popScaleRef.current = 1.16;
  }, [activeIndex]);

  const miniCubes = useMemo(
    () => [
      { pos: [-1.85, 0.75, 0.4], size: 0.24, speed: 1.2, phase: 0.2, lime: true },
      { pos: [1.9, 0.55, -0.35], size: 0.28, speed: 0.9, phase: 1.5, lime: false },
      { pos: [-1.55, -0.85, -0.6], size: 0.2, speed: 1.35, phase: 2.8, lime: false },
      { pos: [1.65, -0.75, 0.65], size: 0.22, speed: 1.05, phase: 4.1, lime: true },
      { pos: [0.2, 1.65, -0.85], size: 0.17, speed: 1.4, phase: 5.0, lime: true },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      spinBoostRef.current = THREE.MathUtils.lerp(spinBoostRef.current, 0, delta * 3.8);
      popScaleRef.current = THREE.MathUtils.lerp(popScaleRef.current, 1, delta * 5.5);

      const targetRotY = t * 0.45 + state.pointer.x * 0.5 + spinBoostRef.current;
      const targetRotX = 0.12 + state.pointer.y * -0.25;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 4.5)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 4.5)
      );
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.08;
      groupRef.current.scale.setScalar(popScaleRef.current);
    }

    crystalRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const c = miniCubes[idx];
      mesh.position.y = c.pos[1] + Math.sin(t * c.speed + c.phase) * 0.18;
      mesh.rotation.x += delta * 0.45 * c.speed;
      mesh.rotation.y += delta * 0.6 * c.speed;
    });
  });

  const currentItem = items.length > 0 ? items[activeIndex % items.length] : null;
  const itemSize = isMobile ? 1.55 : 2.15;

  return (
    <group>
      {/* Central 3D Extruded Minecraft PNG Item */}
      <group ref={groupRef}>
        {currentItem ? (
          DEPTH_LAYERS.map((zOffset, layerIdx) => {
            const isFace = layerIdx === 0 || layerIdx === DEPTH_LAYERS.length - 1;
            return (
              <mesh key={layerIdx} position={[0, 0, zOffset]} castShadow>
                <planeGeometry args={[itemSize, itemSize]} />
                <meshStandardMaterial
                  map={currentItem.texture}
                  emissiveMap={isFace ? currentItem.texture : null}
                  emissive={isFace ? '#ffffff' : '#000000'}
                  emissiveIntensity={isFace ? 0.9 : 0}
                  transparent
                  alphaTest={0.2}
                  side={THREE.DoubleSide}
                  roughness={0.55}
                  metalness={0.05}
                  toneMapped={false}
                  color={isFace ? '#ffffff' : '#2a362e'}
                />
              </mesh>
            );
          })
        ) : (
          <mesh scale={1.5}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#00C878" emissive="#00C878" emissiveIntensity={0.5} />
          </mesh>
        )}
      </group>

      {/* Orbiting mini voxel cubes */}
      {miniCubes.map((cube, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            crystalRefs.current[idx] = el;
          }}
          position={cube.pos}
          castShadow
        >
          <boxGeometry args={[cube.size, cube.size, cube.size]} />
          <meshStandardMaterial
            color={cube.lime ? '#B6FF5C' : '#00C878'}
            emissive={cube.lime ? '#B6FF5C' : '#00C878'}
            emissiveIntensity={0.85}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}
