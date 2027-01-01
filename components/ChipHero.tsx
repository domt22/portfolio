'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Instance,
  Instances,
  Lightformer,
  PresentationControls,
  RoundedBox,
  Text,
} from '@react-three/drei';
import * as THREE from 'three';

// Self-hosted so the 3D text does not download its default font from a third-party CDN
const TEXT_FONT = '/fonts/Geist-Regular.ttf';

// The three segments that make up each formed DIP lead
const LEAD_SEGMENTS: {
  size: [number, number, number];
  dx: number;
  y: number;
  color: string;
  metalness: number;
  roughness: number;
}[] = [
  { size: [0.14, 0.035, 0.11], dx: 0.02, y: 0.02, color: '#cbd5e1', metalness: 0.92, roughness: 0.2 },
  { size: [0.035, 0.2, 0.1], dx: 0.08, y: -0.08, color: '#cbd5e1', metalness: 0.92, roughness: 0.2 },
  { size: [0.03, 0.16, 0.05], dx: 0.08, y: -0.24, color: '#94a3b8', metalness: 0.9, roughness: 0.25 },
];

function Dip18Microcontroller() {
  const pins = useMemo<[number, number][]>(() => {
    const coords: [number, number][] = [];
    const count = 9;
    const span = 2.08;
    for (let i = 0; i < count; i++) {
      const z = -span / 2 + (i * span) / (count - 1);
      coords.push([-0.42, z], [0.42, z]);
    }
    return coords;
  }, []);

  return (
    <group position={[0.1, 0.1, 0.18]} rotation={[0.15, 0.25, -0.18]}>
      {/* Matte Black Epoxy DIP-18 Body */}
      <mesh>
        <boxGeometry args={[0.76, 0.26, 2.38]} />
        <meshStandardMaterial color="#181a1f" roughness={0.55} metalness={0.12} />
      </mesh>

      {/* Top Bevel Ridge */}
      <mesh position={[0, 0.135, 0]}>
        <boxGeometry args={[0.66, 0.02, 2.28]} />
        <meshStandardMaterial color="#20232a" roughness={0.5} />
      </mesh>

      {/* Pin-1 Half-Moon Notch */}
      <mesh position={[0, 0.14, -1.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.04, 20]} />
        <meshStandardMaterial color="#0d0e11" roughness={0.8} />
      </mesh>

      {/* Pin-1 Dot */}
      <mesh position={[-0.22, 0.145, -0.94]}>
        <cylinderGeometry args={[0.04, 0.04, 0.01, 16]} />
        <meshStandardMaterial color="#64748b" roughness={0.4} />
      </mesh>

      {/* Chip Silkscreen Marking */}
      <Suspense fallback={null}>
        <Text
          font={TEXT_FONT}
          position={[0.02, 0.15, 0.08]}
          rotation={[-Math.PI / 2, 0, Math.PI / 2]}
          fontSize={0.13}
          color="#cbd5e1"
          anchorX="center"
          anchorY="middle"
        >
          PIC16F628A-I/P
        </Text>
      </Suspense>

      {/* 18 Formed Tin-Plated DIP Leads (instanced: 3 draw calls) */}
      {LEAD_SEGMENTS.map((seg, n) => (
        <Instances key={n} limit={pins.length} frustumCulled={false}>
          <boxGeometry args={seg.size} />
          <meshStandardMaterial
            color={seg.color}
            metalness={seg.metalness}
            roughness={seg.roughness}
          />
          {pins.map(([x, z], i) => (
            <Instance key={i} position={[x + Math.sign(x) * seg.dx, seg.y, z]} />
          ))}
        </Instances>
      ))}
    </group>
  );
}

function FirmwareCodeCard() {
  const cursorRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (cursorRef.current) {
      cursorRef.current.visible = Math.floor(state.clock.elapsedTime * 2.2) % 2 === 0;
    }
  });

  const codeLines = [
    { text: '// main.c - PIC16F628A', color: '#94a3b8' },
    { text: '#include <xc.h>', color: '#38bdf8' },
    { text: 'TRISB = 0x00;', color: '#fbbf24' },
    { text: 'while (1) {', color: '#e2e8f0' },
    { text: '  PORTBbits.RB0 ^= 1;', color: '#34d399' },
    { text: '  __delay_ms(250);', color: '#a78bfa' },
    { text: '}', color: '#e2e8f0' },
  ];

  return (
    <group position={[-1.25, 0.72, -1.05]} rotation={[0.08, 0.22, 0.04]}>
      {/* Dark Slate Glass Terminal Card (contrasts sharply against sand/tan) */}
      <RoundedBox args={[1.95, 1.38, 0.05]} radius={0.08} smoothness={4}>
        <meshStandardMaterial
          color="#141820"
          roughness={0.25}
          metalness={0.15}
          transparent
          opacity={0.94}
        />
      </RoundedBox>

      {/* Subtle Warm Metallic Border Frame */}
      <RoundedBox args={[1.99, 1.42, 0.035]} radius={0.09} smoothness={4}>
        <meshStandardMaterial color="#57534e" metalness={0.7} roughness={0.3} />
      </RoundedBox>

      {/* Window Traffic Dots */}
      {[
        [-0.78, 0.54, '#f87171'],
        [-0.67, 0.54, '#fbbf24'],
        [-0.56, 0.54, '#34d399'],
      ].map(([x, y, color], i) => (
        <mesh key={i} position={[x as number, y as number, 0.032]}>
          <circleGeometry args={[0.032, 16]} />
          <meshBasicMaterial color={color as string} />
        </mesh>
      ))}

      {/* Embedded C Register Code Lines */}
      <Suspense fallback={null}>
        {codeLines.map((line, i) => (
          <Text
            font={TEXT_FONT}
            key={i}
            position={[-0.82, 0.34 - i * 0.145, 0.034]}
            fontSize={0.088}
            color={line.color}
            anchorX="left"
            anchorY="middle"
          >
            {line.text}
          </Text>
        ))}
      </Suspense>

      {/* Blinking Terminal Cursor */}
      <mesh ref={cursorRef} position={[-0.68, -0.53, 0.034]}>
        <planeGeometry args={[0.055, 0.09]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>
    </group>
  );
}

function OledBreakoutModule() {
  return (
    <group position={[-1.42, -0.58, 0.35]} rotation={[0.3, 0.42, 0.18]}>
      <mesh>
        <boxGeometry args={[1.1, 0.06, 1.05]} />
        <meshStandardMaterial color="#0f294a" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.045, 0.05]}>
        <boxGeometry args={[0.94, 0.03, 0.65]} />
        <meshStandardMaterial
          color="#06121e"
          emissive="#0ea5e9"
          emissiveIntensity={0.35}
          roughness={0.12}
          metalness={0.8}
        />
      </mesh>
      <Suspense fallback={null}>
        <Text
          font={TEXT_FONT}
          position={[-0.38, 0.068, -0.14]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.075}
          color="#38bdf8"
          anchorX="left"
        >
          {'0x3C: READY'}
        </Text>
      </Suspense>
      {[
        [-0.14, 0.066, 0.04, 0.56],
        [-0.22, 0.066, 0.18, 0.38],
      ].map(([x, y, z, w], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, 0.005, 0.045]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      ))}
      {[-0.3, -0.1, 0.1, 0.3].map((x, i) => (
        <mesh key={i} position={[x, 0.04, -0.42]}>
          <cylinderGeometry args={[0.042, 0.042, 0.07, 16]} />
          <meshStandardMaterial color="#e0b84c" metalness={0.92} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function RotaryEncoderUnit() {
  return (
    <group position={[1.38, 0.72, -0.25]} rotation={[0.4, -0.45, -0.25]}>
      <mesh>
        <boxGeometry args={[0.68, 0.24, 0.68]} />
        <meshStandardMaterial color="#64748b" metalness={0.88} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.18, 24]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.34, 24]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.94} roughness={0.18} />
      </mesh>
      {[-0.18, 0, 0.18].map((x, i) => (
        <mesh key={i} position={[x, -0.22, 0.22]}>
          <boxGeometry args={[0.04, 0.22, 0.03]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function QuartzCrystalAndPassives() {
  const ledMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (ledMatRef.current) {
      ledMatRef.current.emissiveIntensity =
        1.5 + Math.sin(state.clock.elapsedTime * 4.5) * 0.8;
    }
  });

  return (
    <>
      {/* 20MHz HC-49S Metal Quartz Crystal */}
      <group position={[1.28, -0.68, 0.55]} rotation={[-0.3, 0.5, 0.45]}>
        <mesh>
          <boxGeometry args={[0.52, 0.18, 0.22]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.16} />
        </mesh>
        {[-0.14, 0.14].map((x, i) => (
          <mesh key={i} position={[x, -0.24, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.32, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Axial Carbon-Film Resistor */}
      <group position={[0.18, -1.05, 0.68]} rotation={[0.25, -0.35, 0.38]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.085, 0.085, 0.38, 20]} />
          <meshStandardMaterial color="#c29b61" roughness={0.45} />
        </mesh>
        {[
          [-0.11, '#78350f'],
          [-0.04, '#090a0d'],
          [0.03, '#dc2626'],
          [0.11, '#eab308'],
        ].map(([x, color], i) => (
          <mesh key={i} position={[x as number, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.088, 0.088, 0.03, 20]} />
            <meshStandardMaterial color={color as string} roughness={0.35} />
          </mesh>
        ))}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.95, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {/* 5mm Glowing Status LED */}
      <group position={[0.72, 1.18, 0.38]} rotation={[-0.35, -0.25, -0.3]}>
        <mesh position={[0, 0.14, 0]}>
          <sphereGeometry args={[0.14, 20, 20]} />
          <meshStandardMaterial
            ref={ledMatRef}
            color="#10b981"
            emissive="#059669"
            emissiveIntensity={1.8}
            roughness={0.15}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.14, 0.14, 0.24, 20]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#059669"
            emissiveIntensity={1.4}
            roughness={0.15}
            toneMapped={false}
          />
        </mesh>
        {[-0.05, 0.05].map((x, i) => (
          <mesh key={i} position={[x, -0.28, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 0.36, 10]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </>
  );
}

function HardwareCluster({ isHovered }: { isHovered: boolean }) {
  const clusterRef = useRef<THREE.Group>(null);

  const baseRotX = THREE.MathUtils.degToRad(12);
  const baseRotY = THREE.MathUtils.degToRad(-10);
  const maxTilt = THREE.MathUtils.degToRad(20);

  useFrame((state, delta) => {
    if (!clusterRef.current) return;

    const targetX = isHovered ? baseRotX - state.pointer.y * maxTilt : baseRotX;
    const targetY = isHovered ? baseRotY + state.pointer.x * maxTilt : baseRotY;

    clusterRef.current.rotation.x = THREE.MathUtils.lerp(
      clusterRef.current.rotation.x,
      targetX,
      1 - Math.exp(-10 * delta)
    );
    clusterRef.current.rotation.y = THREE.MathUtils.lerp(
      clusterRef.current.rotation.y,
      targetY,
      1 - Math.exp(-10 * delta)
    );
  });

  return (
    <group ref={clusterRef} rotation={[baseRotX, baseRotY, 0]}>
      {/* Depth Layer 1 (Back): Frosted Dark Terminal Card with Embedded C */}
      <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.16}>
        <FirmwareCodeCard />
      </Float>

      {/* Depth Layer 2 (Center): PIC16F628A-I/P DIP-18 Microcontroller */}
      <Float speed={1.6} rotationIntensity={0.16} floatIntensity={0.22}>
        <Dip18Microcontroller />
      </Float>

      {/* Depth Layer 3 (Orbiting): OLED, Encoder, Crystal, Resistor, LED */}
      <Float speed={2.0} rotationIntensity={0.24} floatIntensity={0.3}>
        <OledBreakoutModule />
      </Float>

      <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.28}>
        <RotaryEncoderUnit />
      </Float>

      <Float speed={2.2} rotationIntensity={0.26} floatIntensity={0.32}>
        <QuartzCrystalAndPassives />
      </Float>
    </group>
  );
}

export default function ChipHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Touch devices: no drag or tilt, so swipes scroll the page
    const media = window.matchMedia('(pointer: coarse)');
    const updateTouch = () => setIsTouch(media.matches);
    updateTouch();
    media.addEventListener('change', updateTouch);

    // Stop rendering while the hero is off screen
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      media.removeEventListener('change', updateTouch);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className="relative -m-8 aspect-square w-[calc(100%+4rem)] max-w-116 cursor-grab select-none active:cursor-grabbing pointer-coarse:cursor-auto pointer-coarse:touch-pan-y pointer-coarse:[&_canvas]:touch-pan-y! lg:-m-12 lg:w-[calc(100%+6rem)] lg:max-w-148 mask-[radial-gradient(ellipse_at_center,black_62%,transparent_76%)]"
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0.45, 6.8], fov: 35 }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 8, 5]} intensity={2.2} />
        <pointLight position={[-4, 2, 3]} intensity={1.1} color="#10b981" />

        <PresentationControls
          enabled={!isTouch}
          global={false}
          snap
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 3, Math.PI / 3]}
        >
          <HardwareCluster isHovered={isHovered && !isTouch} />
        </PresentationControls>

        <ContactShadows
          frames={1}
          resolution={256}
          position={[0, -1.55, 0]}
          opacity={0.32}
          scale={5.2}
          blur={3.2}
          far={3.5}
        />
        {/* Reflections built in code, so there is no HDR file to download */}
        <Environment resolution={64}>
          <color attach="background" args={['#5b616b']} />
          <Lightformer intensity={3} position={[0, 5, 2]} scale={[8, 3, 1]} target={[0, 0, 0]} />
          <Lightformer intensity={1.5} position={[-5, 1, 2]} scale={[2, 6, 1]} target={[0, 0, 0]} />
          <Lightformer intensity={1.5} color="#ffe8c7" position={[5, 0, 1]} scale={[2, 5, 1]} target={[0, 0, 0]} />
        </Environment>
      </Canvas>
    </div>
  );
}