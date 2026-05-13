import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PixelAvatar } from './PixelAvatar';

interface PlayerProps {
  avatar: {
    hair: string;
    hairColor: string;
    outfit: string;
    outfitColor: string;
    major: string;
    gender: string;
  };
  username: string;
  targetPosition: [number, number, number] | null;
  onPositionUpdate: (pos: [number, number, number]) => void;
}

export function Player({ avatar, username, targetPosition, onPositionUpdate }: PlayerProps) {
  const group = useRef<THREE.Group>(null);
  const [position, setPosition] = useState<[number, number, number]>([0, 0, 0]);
  const [rotation, setRotation] = useState<[number, number, number]>([0, 0, 0]);
  const [isWalking, setIsWalking] = useState(false);
  
  const speed = 0.15;
  const keys = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { keys.current[e.key] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { keys.current[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    let moved = false;
    let nextPos = [...position] as [number, number, number];
    let nextRot = rotation[1];

    // Keyboard Movement
    const moveX = (keys.current['ArrowRight'] || keys.current['d'] ? -1 : 0) + (keys.current['ArrowLeft'] || keys.current['a'] ? 1 : 0);
    const moveZ = (keys.current['ArrowDown'] || keys.current['s'] ? -1 : 0) + (keys.current['ArrowUp'] || keys.current['w'] ? 1 : 0);

    if (moveX !== 0 || moveZ !== 0) {
      nextPos[0] += moveX * speed;
      nextPos[2] += moveZ * speed;
      nextRot = Math.atan2(moveX, moveZ);
      moved = true;
    } 
    // Mouse Click Movement
    else if (targetPosition) {
      const dx = targetPosition[0] - position[0];
      const dz = targetPosition[2] - position[2];
      const dist = Math.sqrt(dx * dx + dz * dz);

      if (dist > 0.1) {
        nextPos[0] += (dx / dist) * speed;
        nextPos[2] += (dz / dist) * speed;
        nextRot = Math.atan2(dx, dz);
        moved = true;
      }
    }

    if (moved) {
      setPosition(nextPos);
      setRotation([0, nextRot, 0]);
      setIsWalking(true);
      onPositionUpdate(nextPos);
      
      // Update camera follow (simple)
      state.camera.position.lerp(new THREE.Vector3(nextPos[0] + 10, nextPos[1] + 10, nextPos[2] + 10), 0.1);
      state.camera.lookAt(nextPos[0], nextPos[1], nextPos[2]);
    } else {
      setIsWalking(false);
    }
  });

  return (
    <PixelAvatar
      hairId={avatar.hair}
      hairColor={avatar.hairColor}
      outfitId={avatar.outfit}
      outfitColor={avatar.outfitColor}
      majorId={avatar.major}
      genderId={avatar.gender}
      position={position}
      rotation={rotation}
      isWalking={isWalking}
      username={username}
    />
  );
}
