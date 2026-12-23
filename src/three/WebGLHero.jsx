import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function OrbitalObject({ tier }) {
  const group = useRef(null);
  const ringRefs = useRef([]);
  const tick = useRef(0);
  const isLite = tier === 'lite';

  const resources = useMemo(() => {
    const sphereGeo = new THREE.SphereGeometry(1.43, isLite ? 40 : 64, isLite ? 40 : 64);
    const sphereMat = isLite
      ? new THREE.MeshStandardMaterial({ color: '#111421', roughness: 0.28, metalness: 0.7 })
      : new THREE.MeshPhysicalMaterial({
        color: '#111421', roughness: 0.22, metalness: 0.82,
        clearcoat: 1, clearcoatRoughness: 0.2, envMapIntensity: 0.5,
      });

    const rings = [
      {
        geo: new THREE.TorusGeometry(2.25, 0.009, 8, isLite ? 72 : 128),
        mat: new THREE.MeshBasicMaterial({ color: '#8c9aff', transparent: true, opacity: 0.65 }),
        rotation: [Math.PI / 2.15, 0.18, -0.42], speed: 0.035,
      },
      {
        geo: new THREE.TorusGeometry(1.94, 0.012, 8, isLite ? 64 : 128, Math.PI * 1.34),
        mat: new THREE.MeshBasicMaterial({ color: '#ff9c7c', transparent: true, opacity: 0.68 }),
        rotation: [Math.PI / 2.45, -0.35, 0.52], speed: -0.028,
      },
    ];

    let overlay = null;
    let glow = null;
    if (!isLite) {
      rings.push({
        geo: new THREE.TorusGeometry(1.67, 0.006, 8, 112, Math.PI * 1.62),
        mat: new THREE.MeshBasicMaterial({ color: '#c8ceff', transparent: true, opacity: 0.34 }),
        rotation: [Math.PI / 2.9, 0.52, 0.98], speed: 0.018,
      });
      overlay = {
        geo: new THREE.SphereGeometry(1.43, 32, 32),
        mat: new THREE.MeshBasicMaterial({ color: '#06070c', transparent: true, opacity: 0.18 }),
      };
      glow = {
        geo: new THREE.TorusGeometry(2.25, 0.05, 8, 112),
        mat: new THREE.MeshBasicMaterial({ color: '#7b8cff', transparent: true, opacity: 0.06 }),
        rotation: [Math.PI / 2.1, 0.2, -0.42],
      };
    }

    return { sphereGeo, sphereMat, rings, overlay, glow };
  }, [isLite]);

  useEffect(() => () => {
    resources.sphereGeo.dispose();
    resources.sphereMat.dispose();
    resources.rings.forEach(({ geo, mat }) => { geo.dispose(); mat.dispose(); });
    resources.overlay?.geo.dispose();
    resources.overlay?.mat.dispose();
    resources.glow?.geo.dispose();
    resources.glow?.mat.dispose();
  }, [resources]);

  useFrame((state, delta) => {
    if (!group.current) return;
    // Half-rate animation on the lightweight tier.
    if (isLite && (tick.current += 1) % 2 !== 0) return;

    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-dt * (isLite ? 3 : 3.5));
    const t = state.clock.elapsedTime;
    const targetX = state.pointer.y * 0.16;
    const targetY = state.pointer.x * 0.22;
    group.current.rotation.x += (targetX - group.current.rotation.x) * damp;
    group.current.rotation.y += (targetY - group.current.rotation.y) * damp;
    group.current.position.y = Math.sin(t * 0.55) * (isLite ? 0.03 : 0.045);
    if (!isLite) group.current.scale.setScalar(1 + Math.sin(t * 0.45) * 0.008);

    ringRefs.current.forEach((mesh, index) => {
      if (mesh) mesh.rotation.z += dt * resources.rings[index].speed;
    });
  });

  return (
    <group ref={group}>
      <mesh geometry={resources.sphereGeo} material={resources.sphereMat} dispose={null} />
      {resources.overlay && (
        <mesh
          geometry={resources.overlay.geo}
          material={resources.overlay.mat}
          scale={1.005}
          dispose={null}
        />
      )}
      {resources.rings.map((ring, index) => (
        <mesh
          key={index}
          ref={(el) => { ringRefs.current[index] = el; }}
          geometry={ring.geo}
          material={ring.mat}
          rotation={ring.rotation}
          dispose={null}
        />
      ))}
      {resources.glow && (
        <mesh
          geometry={resources.glow.geo}
          material={resources.glow.mat}
          rotation={resources.glow.rotation}
          dispose={null}
        />
      )}
    </group>
  );
}

function ParticleField({ count, radius, depth, size, color, opacity, speed, parallax = 0 }) {
  const ref = useRef(null);
  const { geo, mat } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const rand = (i, seed) => {
      const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < count; i += 1) {
      const r = radius + rand(i, 1) * depth;
      const theta = rand(i, 2) * Math.PI * 2;
      const phi = Math.acos(2 * rand(i, 3) - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color, size, transparent: true, opacity, depthWrite: false, sizeAttenuation: true,
    });
    return { geo: geometry, mat: material };
  }, [count, radius, depth, size, color, opacity]);

  useEffect(() => () => { geo.dispose(); mat.dispose(); }, [geo, mat]);
  useFrame((state, delta) => {
    if (!ref.current) return;
    const dt = Math.min(delta, 0.05);
    ref.current.rotation.y += dt * speed;
    if (parallax) {
      const damp = 1 - Math.exp(-dt * 2);
      ref.current.position.x += (state.pointer.x * parallax - ref.current.position.x) * damp;
      ref.current.position.y += (state.pointer.y * parallax * 0.6 - ref.current.position.y) * damp;
    }
  });

  return <points ref={ref} geometry={geo} material={mat} dispose={null} />;
}

export default function WebGLHero({ tier, active }) {
  const isLite = tier === 'lite';
  return (
    <Canvas
      dpr={isLite ? [1, 1.25] : [1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: !isLite, alpha: true, powerPreference: isLite ? 'low-power' : 'high-performance' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.22} />
        <directionalLight position={[4, 4, 5]} intensity={1.3} color="#dfe4ff" />
        <pointLight position={[3.8, 2.6, 3.2]} intensity={32} color="#7b8cff" distance={12} />
        <pointLight position={[-3.2, -2.2, 2.2]} intensity={20} color="#ff8e6e" distance={10} />
        <OrbitalObject tier={tier} />
        {!isLite && (
          <>
            <ParticleField count={16} radius={2.2} depth={1.6} size={0.035} color="#aab4ff" opacity={0.55} speed={0.05} parallax={0.12} />
            <ParticleField count={70} radius={9} depth={16} size={0.03} color="#c8ceff" opacity={0.45} speed={0.02} parallax={0.25} />
          </>
        )}
      </Suspense>
    </Canvas>
  );
}
