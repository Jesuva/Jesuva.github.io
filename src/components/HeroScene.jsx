import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';

/**
 * One fabric, many topologies — morphs with the section that owns the viewport.
 * Hero = mesh grid · Systems = flagship hubs · Skills = layered bus ·
 * Experience = vertical chain · Writing = article rails · Contact = channel triad.
 */
function buildFabric(compact, phase) {
  const nodes = [];
  const links = [];
  const push = (x, y, z = 0) => {
    nodes.push(new THREE.Vector3(x, y, z));
    return nodes.length - 1;
  };

  if (phase === 'skills') {
    const rows = compact ? 6 : 8;
    const cols = compact ? 5 : 7;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const nx = (x / (cols - 1) - 0.5) * (compact ? 5.4 : 7.2) + 0.4;
        const ny = (0.5 - y / (rows - 1)) * (compact ? 3.4 : 4.4);
        const z = Math.sin(x * 0.5 + y * 0.35) * 0.28;
        push(nx, ny, z);
      }
    }
    const index = (x, y) => y * cols + x;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols - 1; x += 1) links.push([index(x, y), index(x + 1, y)]);
      if (y < rows - 1) links.push([index(0, y), index(0, y + 1)]);
    }
  } else if (phase === 'experience') {
    const stages = compact ? 5 : 7;
    const cols = 3;
    for (let y = 0; y < stages; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const nx = (x - 1) * (compact ? 1.1 : 1.45) + 0.9;
        const ny = (0.5 - y / (stages - 1)) * (compact ? 3.6 : 4.6);
        const z = Math.cos(y * 0.6 + x) * 0.35;
        push(nx, ny, z);
      }
    }
    for (let y = 0; y < stages; y += 1) {
      const base = y * cols;
      links.push([base, base + 1], [base + 1, base + 2]);
      if (y < stages - 1) links.push([base + 1, base + cols + 1]);
    }
  } else if (phase === 'systems') {
    const hubs = [
      [1.8, 1.4, 0.4],
      [3.2, 0.6, -0.2],
      [2.4, -0.5, 0.5],
      [0.9, 0.2, -0.35],
      [3.6, -1.2, 0.15],
      [1.2, -1.5, 0.3]
    ];
    hubs.forEach(([x, y, z], i) => {
      const hi = push(x, y, z);
      const ring = compact ? 4 : 5;
      for (let k = 0; k < ring; k += 1) {
        const a = (k / ring) * Math.PI * 2 + i * 0.3;
        const r = 0.55 + (k % 2) * 0.12;
        const li = push(x + Math.cos(a) * r, y + Math.sin(a) * r, z + Math.sin(a) * 0.15);
        links.push([hi, li]);
      }
    });
    for (let i = 0; i < hubs.length - 1; i += 1) links.push([i * ((compact ? 4 : 5) + 1), (i + 1) * ((compact ? 4 : 5) + 1)]);
  } else if (phase === 'writing') {
    const rows = compact ? 4 : 5;
    for (let y = 0; y < rows; y += 1) {
      const ny = (0.5 - y / (rows - 1)) * (compact ? 2.8 : 3.6);
      const left = push(-0.2, ny, 0.1);
      const mid = push(1.6, ny + (y % 2 ? 0.12 : -0.08), -0.1);
      const right = push(3.6, ny, 0.15);
      links.push([left, mid], [mid, right]);
    }
  } else if (phase === 'contact') {
    const triad = [
      [0.6, 0.9, 0.2],
      [2.4, 1.3, -0.15],
      [1.6, -0.8, 0.35]
    ];
    triad.forEach(([x, y, z]) => push(x, y, z));
    links.push([0, 1], [1, 2], [2, 0]);
    triad.forEach(([x, y, z], i) => {
      for (let k = 0; k < 4; k += 1) {
        const a = (k / 4) * Math.PI * 2;
        const li = push(x + Math.cos(a) * 0.7, y + Math.sin(a) * 0.7, z);
        links.push([i, li]);
      }
    });
  } else if (phase === 'about') {
    const cols = compact ? 7 : 9;
    const rows = compact ? 4 : 5;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const nx = (x / (cols - 1) - 0.5) * (compact ? 5.8 : 7.6) + 0.8;
        const ny = (y / (rows - 1) - 0.5) * (compact ? 2.8 : 3.4);
        const z = Math.sin(x * 0.55 + y * 0.7) * 0.45;
        push(nx, ny, z);
      }
    }
    const index = (x, y) => y * cols + x;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        if (x + 1 < cols) links.push([index(x, y), index(x + 1, y)]);
        if (y + 1 < rows) links.push([index(x, y), index(x, y + 1)]);
      }
    }
  } else {
    // hero (default)
    const cols = compact ? 8 : 12;
    const rows = compact ? 5 : 7;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const nx = (x / (cols - 1) - 0.5) * (compact ? 6.2 : 8.4) + 1.35;
        const ny = (y / (rows - 1) - 0.5) * (compact ? 3.2 : 4.1);
        const z = Math.sin(x * 0.72 + y * 0.45) * 0.62;
        push(nx, ny, z);
      }
    }
    const index = (x, y) => y * cols + x;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        if (x + 1 < cols) links.push([index(x, y), index(x + 1, y)]);
        if (y + 1 < rows) links.push([index(x, y), index(x, y + 1)]);
      }
    }
  }

  const positions = [];
  links.forEach(([a, b]) => {
    positions.push(nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z);
  });

  const stride = phase === 'systems' ? 3 : phase === 'contact' ? 2 : 5;
  const packets = links.filter((_, i) => i % (compact ? stride + 1 : stride) === 0).map((link, i) => ({
    link,
    offset: (i * 0.17) % 1,
    signal: i % 4 === 0
  }));

  const hubs = [];
  const leaves = [];
  nodes.forEach((node, i) => {
    if (phase === 'systems' || phase === 'contact') {
      if (i < 6) hubs.push(node);
      else leaves.push(node);
    } else if (i % 5 === 0) hubs.push(node);
    else leaves.push(node);
  });

  return { positions, packets, nodes, hubs, leaves };
}

const PHASE_CAMERA = {
  hero: { pos: [-0.4, 0.15, 8.6], look: [1.2, 0, 0] },
  about: { pos: [0.2, 0.1, 9.2], look: [0.6, 0, 0] },
  systems: { pos: [0.1, 0.05, 9.4], look: [2.0, 0, 0] },
  skills: { pos: [0.3, 0, 9.0], look: [0.5, 0, 0] },
  experience: { pos: [-0.2, 0.1, 8.8], look: [0.8, 0, 0] },
  writing: { pos: [0.4, 0.05, 9.1], look: [1.4, 0, 0] },
  contact: { pos: [0.2, 0.1, 8.7], look: [1.4, 0.1, 0] }
};

function Instances({ points, color, radius }) {
  const ref = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh || points.length === 0) return;
    points.forEach((point, i) => {
      dummy.position.copy(point);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.count = points.length;
    mesh.instanceMatrix.needsUpdate = true;
  }, [points, dummy]);

  if (points.length === 0) return null;

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, Math.max(points.length, 1)]}>
      <sphereGeometry args={[radius, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </instancedMesh>
  );
}

function Packet({ a, b, color, offset, speed }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = (clock.elapsedTime * speed + offset) % 1;
    mesh.position.lerpVectors(a, b, t);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.055, 10, 10]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Fabric({ accent, signal, pointer, phase }) {
  const group = useRef(null);
  const [compact, setCompact] = useState(() => window.innerWidth < 720);
  const fabric = useMemo(() => buildFabric(compact, phase), [compact, phase]);
  const target = useRef({ x: 0, y: 0, s: 1 });
  const packetSpeed = phase === 'systems' ? 0.28 : phase === 'skills' ? 0.22 : phase === 'contact' ? 0.14 : 0.16;

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 720);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    // Settle offsets per phase so the mesh sits in the gutter, not on copy
    const map = {
      hero: { x: 0, y: 0, s: 1 },
      about: { x: -0.35, y: 0.1, s: 0.92 },
      systems: { x: 0.15, y: 0, s: 0.95 },
      skills: { x: -0.2, y: 0, s: 0.9 },
      experience: { x: 0.25, y: 0, s: 0.88 },
      writing: { x: 0.1, y: 0.05, s: 0.86 },
      contact: { x: 0, y: 0.1, s: 0.9 }
    };
    target.current = map[phase] || map.hero;
  }, [phase]);

  const linkGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(fabric.positions, 3));
    return geometry;
  }, [fabric]);

  useFrame(({ clock }, delta) => {
    const node = group.current;
    if (!node) return;
    const idle = Math.sin(clock.elapsedTime * 0.18) * 0.05;
    node.rotation.y = THREE.MathUtils.damp(node.rotation.y, pointer.current.x * 0.22 + idle, 2.4, delta);
    node.rotation.x = THREE.MathUtils.damp(node.rotation.x, pointer.current.y * -0.08, 2.4, delta);
    node.position.x = THREE.MathUtils.damp(node.position.x, target.current.x, 2.2, delta);
    node.position.y = THREE.MathUtils.damp(node.position.y, target.current.y, 2.2, delta);
    const scale = THREE.MathUtils.damp(node.scale.x, target.current.s, 2.2, delta);
    node.scale.setScalar(scale);
  });

  return (
    <group ref={group}>
      <lineSegments geometry={linkGeometry}>
        <lineBasicMaterial color={accent} transparent opacity={phase === 'hero' ? 0.28 : 0.2} />
      </lineSegments>
      <Instances points={fabric.leaves} color={accent} radius={0.032} />
      <Instances points={fabric.hubs} color={signal} radius={0.062} />
      {fabric.packets.map((packet) => (
        <Packet
          key={`${phase}-${packet.link[0]}-${packet.link[1]}-${packet.offset}`}
          a={fabric.nodes[packet.link[0]]}
          b={fabric.nodes[packet.link[1]]}
          color={packet.signal ? signal : accent}
          offset={packet.offset}
          speed={packetSpeed}
        />
      ))}
    </group>
  );
}

function CameraRig({ phase }) {
  useFrame((state, delta) => {
    const cam = PHASE_CAMERA[phase] || PHASE_CAMERA.hero;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, cam.pos[0], 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, cam.pos[1], 2, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, cam.pos[2], 2, delta);
    state.camera.lookAt(cam.look[0], cam.look[1], cam.look[2]);
  });
  return null;
}

export default function HeroScene({ phase = 'hero' }) {
  const pointer = useRef({ x: 0, y: 0 });
  const [running, setRunning] = useState(true);
  const colors = useMemo(() => {
    const style = getComputedStyle(document.documentElement);
    return {
      accent: style.getPropertyValue('--accent').trim() || '#5eead4',
      signal: style.getPropertyValue('--signal').trim() || '#7c9cff',
      fog: style.getPropertyValue('--bg').trim() || '#07090d'
    };
  }, []);

  useEffect(() => {
    const sync = () => setRunning(!document.hidden);
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div className={`hero-scene hero-scene--${phase}`} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={running ? 'always' : 'never'}
        camera={{ position: [-0.4, 0.15, 8.6], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <AdaptiveDpr pixelated />
        <fog attach="fog" args={[colors.fog, 7.5, 14]} />
        <CameraRig phase={phase} />
        <Fabric accent={colors.accent} signal={colors.signal} pointer={pointer} phase={phase} />
      </Canvas>
    </div>
  );
}
