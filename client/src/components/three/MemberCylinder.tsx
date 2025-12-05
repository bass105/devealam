import { useRef, useState, useMemo, Suspense, useCallback, useEffect } from 'react';
import { Canvas, useFrame, useThree, RootState } from '@react-three/fiber';
import { Float, Html, OrbitControls, Text, useTexture } from '@react-three/drei';
import * as THREE from 'three';

import presidentImg from '@assets/generated_images/student_president_headshot.png';
import vicePresidentImg from '@assets/generated_images/vice_president_headshot.png';
import secretaryImg from '@assets/generated_images/secretary_headshot.png';
import treasurerImg from '@assets/generated_images/treasurer_headshot.png';
import eventsImg from '@assets/generated_images/events_coordinator_headshot.png';
import mediaImg from '@assets/generated_images/media_coordinator_headshot.png';

interface Member {
  id: string;
  name: string;
  position: string;
  division: string;
  photo: string;
}

const memberPhotos = [presidentImg, vicePresidentImg, secretaryImg, treasurerImg, eventsImg, mediaImg];

const generateMembers = (): Member[] => {
  const positions = [
    'Ketua', 'Wakil Ketua', 'Sekretaris', 'Bendahara',
    'Koordinator Acara', 'Koordinator Media', 'Koordinator Humas',
    'Koordinator Pendidikan', 'Koordinator Olahraga', 'Koordinator Seni',
    'Anggota Divisi Acara', 'Anggota Divisi Media', 'Anggota Divisi Humas',
    'Anggota Divisi Pendidikan', 'Anggota Divisi Olahraga', 'Anggota Divisi Seni',
    'Staff Sekretariat', 'Staff Keuangan', 'Staff Dokumentasi', 'Staff Logistik'
  ];
  
  const divisions = [
    'Kepemimpinan', 'Administrasi', 'Keuangan', 'Event & Program',
    'Komunikasi', 'Hubungan Masyarakat', 'Pendidikan', 'Olahraga',
    'Seni & Budaya', 'Teknologi', 'Dokumentasi', 'Logistik'
  ];
  
  const names = [
    'Ahmad Rizki', 'Siti Rahma', 'Budi Santoso', 'Dewi Lestari',
    'Eko Prasetyo', 'Fatimah Zahra', 'Gilang Ramadhan', 'Hana Permata',
    'Irfan Maulana', 'Julia Sari', 'Kevin Wijaya', 'Layla Putri',
    'Muhammad Arif', 'Nadia Kusuma', 'Oscar Pratama', 'Putri Andini',
    'Qori Hidayat', 'Rina Anggraeni', 'Surya Dharma', 'Tania Dewi',
    'Umar Faruq', 'Vera Lestari', 'Wawan Setiawan', 'Xena Maharani',
    'Yoga Pratama', 'Zahra Safitri', 'Andi Kurniawan', 'Bella Oktavia',
    'Candra Wijaya', 'Dina Permata', 'Evan Saputra', 'Fira Handayani',
    'Galih Ramadan', 'Hesti Wulandari', 'Imam Syafii', 'Jasmine Putri',
    'Kiki Amelia', 'Lukman Hakim', 'Maya Indah', 'Naufal Rahman'
  ];
  
  return names.map((name, index) => ({
    id: `member-${index + 1}`,
    name,
    position: positions[index % positions.length],
    division: divisions[index % divisions.length],
    photo: memberPhotos[index % memberPhotos.length]
  }));
};

const allMembers = generateMembers();

function MemberCard({ 
  member, 
  index, 
  totalMembers, 
  radius, 
  cylinderRotation,
  selectedId,
  onSelect 
}: { 
  member: Member; 
  index: number; 
  totalMembers: number;
  radius: number;
  cylinderRotation: number;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  const texture = useTexture(member.photo);
  
  const rows = 5;
  const membersPerRow = Math.ceil(totalMembers / rows);
  const row = Math.floor(index / membersPerRow);
  const col = index % membersPerRow;
  
  const angle = (col / membersPerRow) * Math.PI * 2;
  const yOffset = (row - (rows - 1) / 2) * 2.2;
  
  const isSelected = selectedId === member.id;
  
  useFrame((state: RootState) => {
    if (meshRef.current) {
      const currentAngle = angle + cylinderRotation;
      meshRef.current.position.x = Math.sin(currentAngle) * radius;
      meshRef.current.position.z = Math.cos(currentAngle) * radius;
      meshRef.current.position.y = yOffset + Math.sin(state.clock.elapsedTime * 0.5 + index * 0.2) * 0.1;
      
      meshRef.current.rotation.y = currentAngle + Math.PI;
      
      const targetScale = hovered || isSelected ? 1.2 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });
  
  const isLeader = index < 6;
  const cardColor = isLeader ? '#a855f7' : '#22d3ee';
  const glowIntensity = hovered || isSelected ? 2 : 0.5;

  return (
    <group
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(isSelected ? null : member.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.4, 1.8]} />
        <meshStandardMaterial
          color="#0a0a1a"
          emissive={cardColor}
          emissiveIntensity={glowIntensity}
          transparent
          opacity={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[1.3, 1.7]} />
        <meshStandardMaterial
          color="#1a1a2e"
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, 0.3, 0.01]}>
        <circleGeometry args={[0.4, 32]} />
        <meshStandardMaterial
          map={texture}
          emissive={cardColor}
          emissiveIntensity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, 0.3, -0.01]}>
        <ringGeometry args={[0.42, 0.48, 32]} />
        <meshStandardMaterial
          color={cardColor}
          emissive={cardColor}
          emissiveIntensity={hovered ? 3 : 1.5}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {[...Array(4)].map((_, i) => {
        const cornerX = (i % 2 === 0 ? -1 : 1) * 0.6;
        const cornerY = (i < 2 ? 1 : -1) * 0.8;
        return (
          <mesh key={i} position={[cornerX, cornerY, 0.02]}>
            <boxGeometry args={[0.1, 0.02, 0.01]} />
            <meshStandardMaterial
              color={cardColor}
              emissive={cardColor}
              emissiveIntensity={2}
            />
          </mesh>
        );
      })}

      {(hovered || isSelected) && (
        <Html position={[0, -0.7, 0.3]} center distanceFactor={6}>
          <div className="bg-black/95 backdrop-blur-xl border border-primary/60 rounded-lg p-3 min-w-[180px] text-center pointer-events-none neon-border animate-scale-in">
            <h3 className="font-orbitron text-sm text-white mb-1 neon-text">{member.name}</h3>
            <p className="font-rajdhani text-xs text-cyan-400 font-semibold">{member.position}</p>
            <p className="font-rajdhani text-xs text-white/50">{member.division}</p>
          </div>
        </Html>
      )}
    </group>
  );
}

function NeonRing({ radius, y, color, speed }: { radius: number; y: number; color: string; speed: number }) {
  const ringRef = useRef<THREE.Mesh>(null);
  
  useFrame((state: RootState) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * speed;
    }
  });
  
  return (
    <mesh ref={ringRef} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

function CyberParticles() {
  const count = 300;
  const mesh = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 15 + 8;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 20;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  const colors = useMemo(() => {
    const cols = new Float32Array(count * 3);
    const colorPalette = [
      [0.66, 0.33, 0.97],
      [0.13, 0.83, 0.93],
      [0.93, 0.33, 0.78]
    ];
    for (let i = 0; i < count; i++) {
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      cols[i * 3] = color[0];
      cols[i * 3 + 1] = color[1];
      cols[i * 3 + 2] = color[2];
    }
    return cols;
  }, []);

  useFrame((state: RootState) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.08} 
        vertexColors 
        transparent 
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function DataStreams() {
  const count = 20;
  const streamsRef = useRef<THREE.Group>(null);
  
  const streams = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2,
      radius: 7 + Math.random() * 2,
      speed: 0.5 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2
    }));
  }, []);
  
  useFrame((state: RootState) => {
    if (streamsRef.current) {
      streamsRef.current.children.forEach((child, i) => {
        const stream = streams[i];
        const y = ((state.clock.elapsedTime * stream.speed + stream.offset) % 2 - 1) * 8;
        child.position.y = y;
        child.position.x = Math.cos(stream.angle) * stream.radius;
        child.position.z = Math.sin(stream.angle) * stream.radius;
      });
    }
  });
  
  return (
    <group ref={streamsRef}>
      {streams.map((_, i) => (
        <mesh key={i}>
          <boxGeometry args={[0.02, 0.5, 0.02]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={2}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function CylinderScene({ 
  members, 
  selectedId, 
  onSelect,
  autoRotate
}: { 
  members: Member[]; 
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  autoRotate: boolean;
}) {
  const [cylinderRotation, setCylinderRotation] = useState(0);
  const radius = 6;
  
  useFrame((state: RootState, delta: number) => {
    if (autoRotate && !selectedId) {
      setCylinderRotation(prev => prev + delta * 0.15);
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 10, 0]} intensity={1.5} color="#a855f7" />
      <pointLight position={[10, 0, 10]} intensity={0.8} color="#22d3ee" />
      <pointLight position={[-10, 0, -10]} intensity={0.8} color="#ec4899" />
      <spotLight 
        position={[0, 15, 0]} 
        angle={0.6} 
        penumbra={1} 
        intensity={2} 
        color="#a855f7"
        castShadow
      />
      
      <CyberParticles />
      <DataStreams />
      
      <NeonRing radius={radius + 0.5} y={-6} color="#a855f7" speed={0.3} />
      <NeonRing radius={radius + 0.3} y={6} color="#22d3ee" speed={-0.2} />
      <NeonRing radius={radius + 0.7} y={0} color="#ec4899" speed={0.15} />

      {members.map((member, index) => (
        <MemberCard
          key={member.id}
          member={member}
          index={index}
          totalMembers={members.length}
          radius={radius}
          cylinderRotation={cylinderRotation}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      ))}

      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius - 0.5, radius - 0.5, 14, 32, 1, true]} />
        <meshStandardMaterial
          color="#0a0a1a"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>

      <gridHelper 
        args={[40, 40, '#a855f7', '#22d3ee']} 
        position={[0, -8, 0]}
      />

      <fog attach="fog" args={['#050510', 15, 45]} />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={8}
        maxDistance={25}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.5}
        autoRotate={false}
        target={[0, 0, 0]}
      />
    </>
  );
}

function LoadingSpinner() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state: RootState) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 2;
    }
  });
  
  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[1, 0.1, 16, 100, Math.PI * 1.5]} />
      <meshStandardMaterial
        color="#a855f7"
        emissive="#a855f7"
        emissiveIntensity={2}
      />
    </mesh>
  );
}

export function MemberCylinder() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  
  const selectedMember = useMemo(
    () => allMembers.find(m => m.id === selectedId),
    [selectedId]
  );

  return (
    <section id="members" className="py-20 relative overflow-hidden bg-cyber-dark">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center mb-8">
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 uppercase tracking-wider animate-slide-down">
            Tim{' '}
            <span className="text-gradient-cyber animate-holographic">
              Organisasi
            </span>
          </h2>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
            40 anggota yang berdedikasi untuk memimpin dan mengembangkan organisasi
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`px-6 py-2 rounded-lg font-rajdhani text-sm transition-all duration-300 ${
                autoRotate 
                  ? 'bg-primary/30 border border-primary text-primary neon-border' 
                  : 'bg-muted/30 border border-muted-foreground/30 text-muted-foreground'
              }`}
            >
              {autoRotate ? 'Auto Rotate: ON' : 'Auto Rotate: OFF'}
            </button>
            <p className="font-rajdhani text-sm text-primary/60">
              Drag untuk memutar • Scroll untuk zoom • Klik kartu untuk detail
            </p>
          </div>
        </div>
      </div>

      <div className="h-[700px] w-full relative">
        <Canvas
          camera={{ position: [0, 2, 18], fov: 50 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={<LoadingSpinner />}>
            <CylinderScene
              members={allMembers}
              selectedId={selectedId}
              onSelect={setSelectedId}
              autoRotate={autoRotate}
            />
          </Suspense>
        </Canvas>
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="led-dot-small"
              style={{ 
                backgroundColor: ['#a855f7', '#22d3ee', '#ec4899', '#a855f7', '#22d3ee'][i],
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="led-dot-small"
              style={{ 
                backgroundColor: ['#22d3ee', '#ec4899', '#a855f7', '#22d3ee', '#ec4899'][i],
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>
      </div>

      {selectedMember && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-scale-in">
          <div className="glass-effect-strong rounded-2xl p-6 min-w-[320px] neon-border">
            <div className="text-center">
              <div className="relative inline-block mb-4">
                <img
                  src={selectedMember.photo}
                  alt={selectedMember.name}
                  className="w-20 h-20 rounded-full mx-auto border-2 border-primary animate-glow-pulse object-cover"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/30 to-accent/30 animate-pulse" />
              </div>
              <h3 className="font-orbitron text-xl text-white mb-1 neon-text">{selectedMember.name}</h3>
              <p className="font-rajdhani text-cyan-400 font-semibold text-lg">{selectedMember.position}</p>
              <p className="font-rajdhani text-white/60 text-sm mb-4">{selectedMember.division}</p>
              <button
                onClick={() => setSelectedId(null)}
                className="px-8 py-2 bg-primary/20 hover:bg-primary/40 border border-primary/50 hover:border-primary rounded-lg font-rajdhani text-sm text-white transition-all duration-300 hover:scale-105 cursor-glow"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
    </section>
  );
}
