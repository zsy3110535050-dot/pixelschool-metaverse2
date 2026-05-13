import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box } from '@react-three/drei';
import * as THREE from 'three';

interface AvatarProps {
  hairId?: string;
  hairColor?: string;
  outfitId?: string;
  outfitColor?: string;
  majorId?: string;
  genderId?: string;
  username?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  isMe?: boolean;
  isWalking?: boolean;
}

export function PixelAvatar({
  hairId = 'short',
  hairColor,
  outfitId = 'uniform',
  outfitColor,
  majorId = 'cs',
  genderId = 'male',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isWalking = false,
}: AvatarProps) {
  const group = useRef<THREE.Group>(null);
  
  // Animation for "cuteness" and walking
  useFrame((state) => {
    if (group.current) {
      if (isWalking) {
        // Walking bobbing
        group.current.position.y = Math.abs(Math.sin(state.clock.elapsedTime * 10)) * 0.1;
        // Walking wobble
        group.current.rotation.z = Math.sin(state.clock.elapsedTime * 10) * 0.05;
      } else {
        // Idle gentle bobbing
        group.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;
        group.current.rotation.z = 0;
      }
    }
  });

  const finalHairColor = hairColor || getHairColor(hairId);
  const finalOutfitColor = outfitColor || getOutfitColor(outfitId);

  // Simplified Voxel Parts
  return (
    <group ref={group} position={position} rotation={rotation}>
      {/* Head */}
      <Box args={[0.5, 0.5, 0.5]} position={[0, 1.4, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Box>
      
      {/* Eyes */}
      <Box args={[0.05, 0.05, 0.05]} position={[0.1, 1.45, 0.26]}>
        <meshStandardMaterial color="#000000" />
      </Box>
      <Box args={[0.05, 0.05, 0.05]} position={[-0.1, 1.45, 0.26]}>
        <meshStandardMaterial color="#000000" />
      </Box>

      {/* Hair - Voxel style */}
      <Box args={[0.55, 0.2, 0.55]} position={[0, 1.6, 0]}>
        <meshStandardMaterial color={finalHairColor} />
      </Box>
      {hairId === 'long' && (
        <Box args={[0.55, 0.4, 0.1]} position={[0, 1.4, -0.22]}>
          <meshStandardMaterial color={finalHairColor} />
        </Box>
      )}

      {/* Body */}
      <Box args={[0.6, 0.7, 0.3]} position={[0, 0.8, 0]}>
        <meshStandardMaterial color={finalOutfitColor} />
      </Box>

      {/* Arms */}
      <Box args={[0.15, 0.5, 0.15]} position={[0.4, 0.8, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Box>
      <Box args={[0.15, 0.5, 0.15]} position={[-0.4, 0.8, 0]}>
        <meshStandardMaterial color="#ffdbac" />
      </Box>

      {/* Legs */}
      <Box args={[0.2, 0.5, 0.2]} position={[0.15, 0.25, 0]}>
        <meshStandardMaterial color="#333333" />
      </Box>
      <Box args={[0.2, 0.5, 0.2]} position={[-0.15, 0.25, 0]}>
        <meshStandardMaterial color="#333333" />
      </Box>

      {/* Major Indicator (a small floating glow or item) */}
      <Box args={[0.1, 0.1, 0.1]} position={[0, 1.9, 0]}>
        <meshStandardMaterial color={getMajorColor(majorId)} emissive={getMajorColor(majorId)} emissiveIntensity={0.5} />
      </Box>
    </group>
  );
}

function getHairColor(id: string) {
  const hair = {
    short: '#4b2c20',
    long: '#2d1b11',
    bob: '#a0522d',
    spiky: '#cd853f',
    side: '#1a1a1a',
  };
  return hair[id as keyof typeof hair] || hair.short;
}

function getOutfitColor(id: string) {
  const outfit = {
    uniform: '#1e3a8a',
    casual: '#ef4444',
    sporty: '#22c55e',
    aesthetic: '#8b5cf6',
    goth: '#1a1a1a',
  };
  return outfit[id as keyof typeof outfit] || outfit.uniform;
}

function getMajorColor(id: string) {
  const major = {
    cs: '#3b82f6',
    art: '#ec4899',
    music: '#f59e0b',
    business: '#10b981',
    science: '#6366f1',
  };
  return major[id as keyof typeof major] || major.cs;
}
