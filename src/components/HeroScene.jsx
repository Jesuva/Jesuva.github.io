import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';

function buildFabric(compact) {
  const cols = compact ? 8 : 12;
  const rows = compact ? 5 : 7;
  const nodes = [];
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const nx = (x / (cols - 1) - 0.5) * (compact ? 6.2 : 8.4) + 1.35;
      const ny = (y / (rows - 1) - 0.5) * (compact ? 3.2 : 4.1);
      const z = Math.sin(x * 0.72 + y * 0.45) * 0.62;
      nodes.push(new THREE.Vector3(nx, ny, z));
    }
  }

  const links = [];
  const index = (x, y) => y * cols + x;
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      if (x + 1 < cols) links.push([index(x, y), index(x + 1, y)]);
      if (y + 1 < rows) links.push([index(x, y), index(x, y + 1)]);
    }
  }

  const positions = [];
  links.forEach(([a, b]) => {
    positions.push(nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z);
  });

  const packets = links.filter((_, i) => i % (compact ? 6 : 5) === 0).map((link, i) => ({
    link,
    offset: (i * 0.17) % 1,
    amber: i % 4 === 0
  }));

  const hubs = [];
  const leaves = [];
  nodes.forEach((node, i) => {
    const x = i % cols;
    const y = Math.floor(i / cols);
    if (x % 3 === 1 && y % 2 === 0) hubs.push(node);
    else leaves.push(node);
  });

  return { positions, packets, nodes, hubs, leaves };
}

function Instances({ points, color, radius }) {
  const ref = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    points.forEach((point, i) => {
      dummy.position.copy(point);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [points, dummy]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, points.length]}>
      <sphereGeometry args={[radius, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </instancedMesh>
  );
}

function Packet({ a, b, color, offset }) {
  const ref = useRef(null);
  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = (clock.elapsedTime * 0.16 + offset) % 1;
    mesh.position.lerpVectors(a, b, t);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.055, 10, 10]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Fabric({ accent, amber, pointer }) {
  const group = useRef(null);
  const [compact, setCompact] = useState(() => window.innerWidth < 720);
  const fabric = useMemo(() => buildFabric(compact), [compact]);

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 720);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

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
  });

  return (
    <group ref={group}>
      <lineSegments geometry={linkGeometry}>
        <lineBasicMaterial color={accent} transparent opacity={0.28} />
      </lineSegments>
      <Instances points={fabric.leaves} color={accent} radius={0.032} />
      <Instances points={fabric.hubs} color={amber} radius={0.062} />
      {fabric.packets.map((packet) => (
        <Packet
          key={`${packet.link[0]}-${packet.link[1]}`}
          a={fabric.nodes[packet.link[0]]}
          b={fabric.nodes[packet.link[1]]}
          color={packet.amber ? amber : accent}
          offset={packet.offset}
        />
      ))}
    </group>
  );
}

export default function HeroScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const [running, setRunning] = useState(true);
  const colors = useMemo(() => {
    const style = getComputedStyle(document.documentElement);
    return {
      accent: style.getPropertyValue('--accent').trim() || '#5eead4',
      amber: style.getPropertyValue('--amber').trim() || '#f5a623',
      fog: style.getPropertyValue('--bg').trim() || '#07090d'
    };
  }, []);

  useEffect(() => {
    const heroSeen = { current: true };
    const sync = () => setRunning(heroSeen.current && !document.hidden);
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', sync);

    const hero = document.getElementById('top');
    let observer;
    if (hero && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        heroSeen.current = entry.isIntersecting;
        sync();
      });
      observer.observe(hero);
    }

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', sync);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={running ? 'always' : 'never'}
        camera={{ position: [-0.4, 0.15, 8.6], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <AdaptiveDpr pixelated />
        <fog attach="fog" args={[colors.fog, 7.5, 14]} />
        <Fabric accent={colors.accent} amber={colors.amber} pointer={pointer} />
      </Canvas>
    </div>
  );
}
