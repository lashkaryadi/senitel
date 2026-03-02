import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const ShieldMesh = ({ score }: { score: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  
  const color = score >= 80 ? "#059669" : score >= 50 ? "#1E40AF" : "#F59E0B";

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.05;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
      glowRef.current.scale.set(s, s, s);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group>
        {/* Outer glow ring */}
        <mesh ref={glowRef}>
          <torusGeometry args={[1.6, 0.02, 16, 64]} />
          <meshBasicMaterial color={color} transparent opacity={0.4} />
        </mesh>

        {/* Inner ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.2, 0.015, 16, 64]} />
          <meshBasicMaterial color={color} transparent opacity={0.2} />
        </mesh>

        {/* Main shield sphere */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color={color}
            speed={2}
            distort={0.15}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Inner core glow */}
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.3} />
        </mesh>

        {/* Orbiting particles */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <OrbitingDot key={i} index={i} color={color} />
        ))}
      </group>
    </Float>
  );
};

const OrbitingDot = ({ index, color }: { index: number; color: string }) => {
  const ref = useRef<THREE.Mesh>(null);
  const angle = (index / 6) * Math.PI * 2;
  const radius = 1.4;

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * 0.5 + angle;
      ref.current.position.x = Math.cos(t) * radius;
      ref.current.position.z = Math.sin(t) * radius;
      ref.current.position.y = Math.sin(t * 2) * 0.2;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
};

interface ComplianceShield3DProps {
  score: number;
}

const ComplianceShield3D = ({ score }: ComplianceShield3DProps) => {
  return (
    <div className="w-full h-48 relative">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-3, -3, 2]} intensity={0.5} color="#1E40AF" />
        <ShieldMesh score={score} />
      </Canvas>
    </div>
  );
};

export default ComplianceShield3D;
