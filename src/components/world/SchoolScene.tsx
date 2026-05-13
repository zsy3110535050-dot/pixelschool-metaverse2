import { Box, Plane, Sky, ContactShadows } from '@react-three/drei';

export function SchoolScene({ onGroundClick }: { onGroundClick?: (point: [number, number, number]) => void }) {
  return (
    <>
      <Sky sunPosition={[100, 20, 100]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      {/* Ground */}
      <Plane 
        args={[200, 200]} 
        rotation={[-Math.PI / 2, 0, 0]} 
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          onGroundClick?.([e.point.x, e.point.y, e.point.z]);
        }}
      >
        <meshStandardMaterial color="#88cc88" />
      </Plane>

      {/* Basic Voxel Building (School) */}
      <Box args={[10, 5, 10]} position={[0, 2.5, -15]}>
        <meshStandardMaterial color="#eeeeee" />
      </Box>
      <Box args={[12, 1, 12]} position={[0, 0.5, -15]}>
        <meshStandardMaterial color="#cccccc" />
      </Box>
      <Box args={[2, 3, 0.1]} position={[0, 1.5, -10]}>
        <meshStandardMaterial color="#4b2c20" />
      </Box>

      {/* Decorative Voxel Trees */}
      <Tree position={[5, 0, -8]} />
      <Tree position={[-5, 0, -10]} />
      <Tree position={[8, 0, -12]} />
      
      <ContactShadows opacity={0.4} scale={20} blur={24} far={10} resolution={256} color="#000000" />
    </>
  );
}

function Tree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Box args={[0.4, 2, 0.4]} position={[0, 1, 0]}>
        <meshStandardMaterial color="#4b2c20" />
      </Box>
      <Box args={[1.5, 1.5, 1.5]} position={[0, 2.5, 0]}>
        <meshStandardMaterial color="#2d5a27" />
      </Box>
    </group>
  );
}
