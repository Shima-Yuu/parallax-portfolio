
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      points: any;
      bufferGeometry: any;
      bufferAttribute: any;
      shaderMaterial: any;
      group: any;
    }
  }
}

// Custom Shader for Infinite Tunnel Effect
const tunnelVertexShader = `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uScroll;
  
  attribute float aSize;
  attribute float aRandom;
  attribute vec3 aColor; // Not used directly, using uColor instead
  
  varying vec3 vColor;
  varying float vAlpha;
  
  void main() {
    vec3 pos = position;
    
    // Infinite tunnel logic:
    // Move particles towards camera based on time and scroll
    float zOffset = (uTime * 2.0) + (uScroll * 20.0);
    
    // Modulo operator to loop positions within a range
    // range is -100 to 0 (camera is at 0, looking at -z)
    // We want particles to come from -100 towards 0 and loop back to -100
    pos.z = mod(pos.z + zOffset, 100.0) - 100.0;
    
    // Twist effect based on depth and scroll
    float angle = pos.z * 0.02 + (uScroll * 0.5);
    float s = sin(angle);
    float c = cos(angle);
    // Rotate XY
    float nx = pos.x * c - pos.y * s;
    float ny = pos.x * s + pos.y * c;
    pos.x = nx;
    pos.y = ny;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Size attenuation
    gl_PointSize = aSize * (200.0 / -mvPosition.z);
    
    // Fade out particles as they get close to camera or too far
    float alpha = smoothstep(-100.0, -80.0, pos.z) * smoothstep(0.0, -10.0, pos.z);
    vAlpha = alpha;
  }
`;

const tunnelFragmentShader = `
  uniform vec3 uColor;
  varying float vAlpha;
  
  void main() {
    // Circular particle
    float r = distance(gl_PointCoord, vec2(0.5));
    if (r > 0.5) discard;
    
    // Soft edge
    float glow = 1.0 - (r * 2.0);
    glow = pow(glow, 1.5);
    
    gl_FragColor = vec4(uColor, vAlpha * glow);
  }
`;

const InfiniteTunnel = () => {
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const count = 4000;
  
  const [positions, sizes, randoms] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const rnd = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Cylinder distribution
      const theta = Math.random() * Math.PI * 2;
      // Tunnel radius: maintain a clear center
      const radius = 5 + Math.random() * 25; 
      
      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius;
      const z = (Math.random() - 1.0) * 100; // -100 to 0

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      sz[i] = Math.random() * 2.0 + 0.5;
      rnd[i] = Math.random();
    }
    return [pos, sz, rnd];
  }, []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSpeed: { value: 1 },
    uScroll: { value: 0 },
    uColor: { value: new THREE.Color('#6366f1') }
  }), []);

  // Pre-allocate colors to avoid GC in useFrame
  const colors = useMemo(() => ({
    c1: new THREE.Color('#6366f1'),
    c2: new THREE.Color('#ffffff'),
    c3: new THREE.Color('#ff4d4d'),
    c4: new THREE.Color('#00ffcc'),
    c5: new THREE.Color('#a78bfa'),
    target: new THREE.Color()
  }), []);

  useFrame((state) => {
    if (!shaderRef.current || !shaderRef.current.uniforms) return;
    
    const time = state.clock.getElapsedTime();
    const scrollY = window.scrollY;
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = Math.min(Math.max(scrollY / (scrollMax || 1), 0), 1);

    shaderRef.current.uniforms.uTime.value = time * 0.5;
    
    // Reduced speed: was 0.05, now 0.025 (Half speed)
    shaderRef.current.uniforms.uScroll.value = scrollY * 0.025;

    // Dynamic Color Transition
    const { c1, c2, c3, c4, c5, target } = colors;

    if (scrollProgress < 0.2) {
        target.copy(c1).lerp(c2, scrollProgress / 0.2);
    } else if (scrollProgress < 0.5) {
        target.copy(c2).lerp(c3, (scrollProgress - 0.2) / 0.3);
    } else if (scrollProgress < 0.8) {
        target.copy(c3).lerp(c4, (scrollProgress - 0.5) / 0.3);
    } else {
        target.copy(c4).lerp(c5, (scrollProgress - 0.8) / 0.2);
    }

    shaderRef.current.uniforms.uColor.value.lerp(target, 0.05);
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={count}
          array={sizes}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aRandom"
          count={count}
          array={randoms}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={shaderRef}
        vertexShader={tunnelVertexShader}
        fragmentShader={tunnelFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
      />
    </points>
  );
};

const Scene: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#030303]">
      <Canvas 
        dpr={[1, 1.5]} 
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <InfiniteTunnel />
      </Canvas>
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#030303_120%)] opacity-80" />
    </div>
  );
};

export default Scene;
