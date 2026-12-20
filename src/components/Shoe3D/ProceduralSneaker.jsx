import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { COLOR_PALETTES, SHOE_COMPONENTS_META } from '../../data/products';
import { createCarbonTexture, createKnitBumpTexture } from '../../utils/threeHelpers';

function buildSoleShape(widthScale = 1) {
  const shape = new THREE.Shape();
  // Footprint in X-Z plane (drawn in 2D X-Y, then rotated into X-Z)
  shape.moveTo(-1.08, -0.26 * widthScale);
  shape.bezierCurveTo(-1.18, 0, -1.16, 0.24 * widthScale, -0.9, 0.31 * widthScale);
  shape.bezierCurveTo(-0.4, 0.34 * widthScale, -0.1, 0.27 * widthScale, 0.28, 0.39 * widthScale);
  shape.bezierCurveTo(0.72, 0.45 * widthScale, 1.15, 0.33 * widthScale, 1.24, 0.04 * widthScale);
  shape.bezierCurveTo(1.26, -0.22 * widthScale, 0.92, -0.4 * widthScale, 0.45, -0.37 * widthScale);
  shape.bezierCurveTo(0.05, -0.34 * widthScale, -0.25, -0.26 * widthScale, -0.62, -0.31 * widthScale);
  shape.bezierCurveTo(-0.88, -0.34 * widthScale, -1.02, -0.31 * widthScale, -1.08, -0.26 * widthScale);
  return shape;
}

function buildSideQuarterShape(collarHeight = 0) {
  // Side profile of the upper quarter / vamp
  const s = new THREE.Shape();
  s.moveTo(-1.0, -0.1);
  s.lineTo(1.12, -0.1);
  // Toe box rise
  s.bezierCurveTo(1.18, 0.06, 0.95, 0.22, 0.55, 0.26);
  // Eyestay slope up to collar
  s.bezierCurveTo(0.28, 0.3, 0.04, 0.48 + collarHeight * 0.65, -0.28, 0.52 + collarHeight);
  // Ankle opening dip
  s.bezierCurveTo(-0.5, 0.44 + collarHeight * 0.75, -0.72, 0.42 + collarHeight * 0.7, -0.92, 0.48 + collarHeight * 0.85);
  // Heel curve down
  s.bezierCurveTo(-1.08, 0.35 + collarHeight * 0.4, -1.12, 0.1, -1.0, -0.1);
  return s;
}

export default function ProceduralSneaker({
  paletteId = 'white',
  silhouette = 'runner',
  explodeFactor = 0,
  selectedComponent,
  onSelectComponent,
  timelineState,
}) {
  const rootRef = useRef();
  const partRefs = useRef({});
  const explodeCurrent = useRef(0);

  const palette = COLOR_PALETTES[paletteId] || COLOR_PALETTES.white;
  const collarExtra = silhouette === 'hightop' ? 0.26 : silhouette === 'lowcourt' ? -0.06 : 0;
  const lugScale = silhouette === 'trail' ? 1.75 : 1;

  // Procedural textures
  const { knitBump, carbonTex } = useMemo(() => {
    return {
      knitBump: createKnitBumpTexture(),
      carbonTex: createCarbonTexture(),
    };
  }, []);

  // Materials (reused and smoothly color-lerped in useFrame)
  const materials = useMemo(() => {
    return {
      upper: new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.hex),
        roughness: 0.72,
        metalness: 0.04,
        bumpMap: knitBump,
        bumpScale: 0.018,
      }),
      upperSecondary: new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.secondaryHex),
        roughness: 0.48,
        metalness: 0.12,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.accentHex),
        roughness: 0.32,
        metalness: 0.25,
      }),
      midsole: new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.soleHex),
        roughness: 0.42,
        metalness: 0.05,
      }),
      outsole: new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.outsoleHex),
        roughness: 0.85,
        metalness: 0.05,
      }),
      laces: new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.laceHex),
        roughness: 0.78,
        metalness: 0.02,
      }),
      airPod: new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(palette.accentHex),
        roughness: 0.1,
        metalness: 0.05,
        transmission: 0.72,
        thickness: 0.35,
        transparent: true,
        opacity: 0.88,
        ior: 1.45,
      }),
      carbon: new THREE.MeshStandardMaterial({
        map: carbonTex,
        roughness: 0.28,
        metalness: 0.45,
      }),
      alloy: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#c8cdd4'),
        roughness: 0.22,
        metalness: 0.88,
      }),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [knitBump, carbonTex]);

  // Geometries
  const geometries = useMemo(() => {
    const outsoleShape = buildSoleShape(1.03);
    const outsoleGeo = new THREE.ExtrudeGeometry(outsoleShape, {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 28,
    });
    outsoleGeo.rotateX(Math.PI / 2);

    const midsoleShape = buildSoleShape(0.99);
    const midsoleGeo = new THREE.ExtrudeGeometry(midsoleShape, {
      depth: 0.19,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 5,
      curveSegments: 28,
    });
    midsoleGeo.rotateX(Math.PI / 2);

    const insoleShape = buildSoleShape(0.86);
    const insoleGeo = new THREE.ExtrudeGeometry(insoleShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 24,
    });
    insoleGeo.rotateX(Math.PI / 2);

    const quarterShape = buildSideQuarterShape(collarExtra);
    const upperBodyGeo = new THREE.ExtrudeGeometry(quarterShape, {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 6,
      curveSegments: 28,
    });
    upperBodyGeo.translate(0, 0, -0.28);

    // Sculpted tongue
    const tongueCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.48, 0.24, 0),
      new THREE.Vector3(0.24, 0.42, 0),
      new THREE.Vector3(0.02, 0.58 + collarExtra * 0.65, 0),
      new THREE.Vector3(-0.14, 0.66 + collarExtra * 0.85, 0),
    ]);
    const tongueGeo = new THREE.TubeGeometry(tongueCurve, 20, 0.16, 12, false);
    tongueGeo.scale(1, 0.36, 1.45);

    // Heel pull-tab loop
    const pullTabCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.96, 0.42 + collarExtra * 0.75, -0.04),
      new THREE.Vector3(-1.14, 0.58 + collarExtra * 0.82, 0),
      new THREE.Vector3(-0.96, 0.42 + collarExtra * 0.75, 0.04),
    ]);
    const pullTabGeo = new THREE.TubeGeometry(pullTabCurve, 16, 0.022, 8, false);

    // Crisscross laces
    const laceGeos = [];
    const lacePairs = 5;
    for (let i = 0; i < lacePairs; i++) {
      const t = i / (lacePairs - 1);
      const x1 = 0.58 - t * 0.52;
      const x2 = x1 - 0.1;
      const y1 = 0.26 + t * (0.24 + collarExtra * 0.35);
      const y2 = y1 + 0.05;
      const zSpread = 0.21 - t * 0.03;

      const c1 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x1, y1, -zSpread),
        new THREE.Vector3((x1 + x2) / 2, (y1 + y2) / 2 + 0.035, 0),
        new THREE.Vector3(x2, y2, zSpread),
      ]);
      const c2 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x1, y1, zSpread),
        new THREE.Vector3((x1 + x2) / 2, (y1 + y2) / 2 + 0.048, 0),
        new THREE.Vector3(x2, y2, -zSpread),
      ]);
      laceGeos.push(new THREE.TubeGeometry(c1, 14, 0.017, 8, false));
      laceGeos.push(new THREE.TubeGeometry(c2, 14, 0.017, 8, false));
    }

    // Side speed-stripe / exoskeleton rib
    const ribCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.75, 0.02, 0.35),
      new THREE.Vector3(-0.15, 0.14, 0.36),
      new THREE.Vector3(0.45, 0.06, 0.38),
      new THREE.Vector3(0.82, -0.04, 0.34),
    ]);
    const ribGeo = new THREE.TubeGeometry(ribCurve, 24, 0.026, 8, false);

    return {
      outsoleGeo,
      midsoleGeo,
      insoleGeo,
      upperBodyGeo,
      tongueGeo,
      pullTabGeo,
      laceGeos,
      ribGeo,
    };
  }, [collarExtra]);

  // Dispose geometries, materials & textures on unmount
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => {
        if (Array.isArray(g)) g.forEach((sub) => sub.dispose());
        else g.dispose();
      });
    };
  }, [geometries]);

  useEffect(() => {
    return () => {
      knitBump.dispose();
      carbonTex.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [knitBump, carbonTex, materials]);

  // Precompute tread lug positions
  const treadLugs = useMemo(() => {
    const lugs = [];
    for (let i = -4; i <= 4; i++) {
      lugs.push([i * 0.22, -0.49, 0.16]);
      lugs.push([i * 0.22, -0.49, -0.16]);
    }
    return lugs;
  }, []);

  // Precompute eyelet positions
  const eyelets = useMemo(() => {
    const list = [];
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      const x = 0.58 - t * 0.52;
      const y = 0.26 + t * (0.24 + collarExtra * 0.35);
      const z = 0.22 - t * 0.03;
      list.push([x, y, z]);
      list.push([x, y, -z]);
    }
    return list;
  }, [collarExtra]);

  // Animate color transitions, floating motion, and exploded offsets
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const lerpSpeed = 6.5 * dt;

    // Smooth color transitions
    materials.upper.color.lerp(new THREE.Color(palette.hex), lerpSpeed);
    materials.upperSecondary.color.lerp(new THREE.Color(palette.secondaryHex), lerpSpeed);
    materials.accent.color.lerp(new THREE.Color(palette.accentHex), lerpSpeed);
    materials.midsole.color.lerp(new THREE.Color(palette.soleHex), lerpSpeed);
    materials.outsole.color.lerp(new THREE.Color(palette.outsoleHex), lerpSpeed);
    materials.laces.color.lerp(new THREE.Color(palette.laceHex), lerpSpeed);
    materials.airPod.color.lerp(new THREE.Color(palette.accentHex), lerpSpeed);

    // Explode factor (driven by timeline if active, otherwise toggle)
    const targetExplode = timelineState ? timelineState.explodeFactor : explodeFactor;
    explodeCurrent.current = THREE.MathUtils.damp(explodeCurrent.current, targetExplode, 5.5, dt);

    // Animate each component's 3D position
    SHOE_COMPONENTS_META.forEach((meta) => {
      const grp = partRefs.current[meta.id];
      if (!grp) return;
      const isSelected = selectedComponent?.id === meta.id;
      const boost = isSelected ? 1.16 : 1.0;
      const tx = meta.offset[0] * explodeCurrent.current * boost;
      const ty = meta.offset[1] * explodeCurrent.current * boost;
      const tz = meta.offset[2] * explodeCurrent.current * boost;
      grp.position.x = THREE.MathUtils.damp(grp.position.x, tx, 7, dt);
      grp.position.y = THREE.MathUtils.damp(grp.position.y, ty, 7, dt);
      grp.position.z = THREE.MathUtils.damp(grp.position.z, tz, 7, dt);
    });

    // Natural floating animation + timeline transforms
    if (rootRef.current) {
      const floatY = Math.sin(state.clock.elapsedTime * 1.55) * 0.045;
      if (timelineState) {
        rootRef.current.position.y = THREE.MathUtils.damp(
          rootRef.current.position.y,
          timelineState.entryY + floatY * 0.5,
          6,
          dt
        );
        const s = THREE.MathUtils.damp(rootRef.current.scale.x, timelineState.entryScale, 6, dt);
        rootRef.current.scale.setScalar(s);
        rootRef.current.rotation.y = THREE.MathUtils.damp(
          rootRef.current.rotation.y,
          timelineState.rotY,
          5,
          dt
        );
        rootRef.current.rotation.x = THREE.MathUtils.damp(
          rootRef.current.rotation.x,
          timelineState.rotX,
          5,
          dt
        );
      } else {
        rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, floatY, 5, dt);
        const s = THREE.MathUtils.damp(rootRef.current.scale.x, 1, 6, dt);
        rootRef.current.scale.setScalar(s);
        rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, -0.35, 5, dt);
        rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, 0.05, 5, dt);
      }
    }
  });

  const handlePartClick = (e, meta) => {
    e.stopPropagation();
    if (onSelectComponent) {
      onSelectComponent(meta);
    }
  };

  const showLabels = (timelineState ? timelineState.explodeFactor : explodeFactor) > 0.35;

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* 1. OUTSOLE */}
      <group
        ref={(el) => (partRefs.current.outsole = el)}
        onClick={(e) => handlePartClick(e, SHOE_COMPONENTS_META[0])}
      >
        <mesh geometry={geometries.outsoleGeo} material={materials.outsole} position={[0, -0.38, 0]} castShadow receiveShadow />
        {treadLugs.map((pos, idx) => (
          <mesh
            key={idx}
            position={pos}
            scale={[1, lugScale, 1]}
            material={materials.outsole}
            castShadow
          >
            <boxGeometry args={[0.14, 0.045, 0.14]} />
          </mesh>
        ))}
        {/* Toe bumper wrap */}
        <mesh position={[1.19, -0.28, 0]} rotation={[0, 0, -0.35]} material={materials.outsole} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 0.16, 16, 1, false, -Math.PI / 2, Math.PI]} />
        </mesh>
        {showLabels && (
          <CalloutBadge
            position={SHOE_COMPONENTS_META[0].anchor}
            meta={SHOE_COMPONENTS_META[0]}
            active={selectedComponent?.id === 'outsole'}
            onSelect={onSelectComponent}
          />
        )}
      </group>

      {/* 2. MIDSOLE */}
      <group
        ref={(el) => (partRefs.current.midsole = el)}
        onClick={(e) => handlePartClick(e, SHOE_COMPONENTS_META[1])}
      >
        <mesh geometry={geometries.midsoleGeo} material={materials.midsole} position={[0, -0.17, 0]} castShadow receiveShadow />
        {/* Pressurized Heel Air Pod */}
        <mesh position={[-0.65, -0.26, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.airPod} castShadow>
          <capsuleGeometry args={[0.075, 0.44, 8, 16]} />
        </mesh>
        {/* Midfoot Propulsion Shank (Carbon for carbon/runner silhouettes) */}
        <mesh
          position={[0.08, -0.29, 0]}
          material={silhouette === 'carbon' ? materials.carbon : materials.upperSecondary}
          castShadow
        >
          <boxGeometry args={[0.72, 0.04, 0.48]} />
        </mesh>
        {showLabels && (
          <CalloutBadge
            position={SHOE_COMPONENTS_META[1].anchor}
            meta={SHOE_COMPONENTS_META[1]}
            active={selectedComponent?.id === 'midsole'}
            onSelect={onSelectComponent}
          />
        )}
      </group>

      {/* 3. INNER SOLE */}
      <group
        ref={(el) => (partRefs.current.insole = el)}
        onClick={(e) => handlePartClick(e, SHOE_COMPONENTS_META[2])}
      >
        <mesh geometry={geometries.insoleGeo} material={materials.accent} position={[0, -0.05, 0]} receiveShadow />
        <mesh position={[-0.65, -0.03, 0]} material={materials.upperSecondary}>
          <cylinderGeometry args={[0.17, 0.17, 0.025, 20]} />
        </mesh>
        {showLabels && (
          <CalloutBadge
            position={SHOE_COMPONENTS_META[2].anchor}
            meta={SHOE_COMPONENTS_META[2]}
            active={selectedComponent?.id === 'insole'}
            onSelect={onSelectComponent}
          />
        )}
      </group>

      {/* 4. UPPER */}
      <group
        ref={(el) => (partRefs.current.upper = el)}
        onClick={(e) => handlePartClick(e, SHOE_COMPONENTS_META[3])}
      >
        <mesh geometry={geometries.upperBodyGeo} material={materials.upper} castShadow receiveShadow />
        {/* Toe Cap Overlay */}
        <mesh position={[0.92, 0.04, 0]} scale={[1.15, 0.52, 1.05]} material={materials.upperSecondary} castShadow>
          <sphereGeometry args={[0.31, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        </mesh>
        {/* Side Exoskeleton Ribs (left & right) */}
        <mesh geometry={geometries.ribGeo} material={materials.accent} castShadow />
        <mesh geometry={geometries.ribGeo} material={materials.accent} scale={[1, 1, -1]} castShadow />
        {/* Ankle Collar Pad */}
        <mesh
          position={[-0.62, 0.44 + collarExtra * 0.85, 0]}
          rotation={[Math.PI / 2, 0.12, 0]}
          material={materials.upperSecondary}
          castShadow
        >
          <torusGeometry args={[0.29, 0.075, 14, 28]} />
        </mesh>
        {showLabels && (
          <CalloutBadge
            position={SHOE_COMPONENTS_META[3].anchor}
            meta={SHOE_COMPONENTS_META[3]}
            active={selectedComponent?.id === 'upper'}
            onSelect={onSelectComponent}
          />
        )}
      </group>

      {/* 5. HEEL SECTION */}
      <group
        ref={(el) => (partRefs.current.heel = el)}
        onClick={(e) => handlePartClick(e, SHOE_COMPONENTS_META[4])}
      >
        <mesh position={[-0.95, 0.14 + collarExtra * 0.3, 0]} material={materials.upperSecondary} castShadow>
          <cylinderGeometry args={[0.28, 0.33, 0.42 + collarExtra * 0.5, 20, 1, false, Math.PI * 0.55, Math.PI * 0.9]} />
        </mesh>
        {/* Heel Pull-Tab */}
        <mesh geometry={geometries.pullTabGeo} material={materials.accent} castShadow />
        {/* JODAX Metallic Heel Clip */}
        <mesh position={[-1.08, 0.05, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.alloy} castShadow>
          <boxGeometry args={[0.32, 0.08, 0.05]} />
        </mesh>
        {showLabels && (
          <CalloutBadge
            position={SHOE_COMPONENTS_META[4].anchor}
            meta={SHOE_COMPONENTS_META[4]}
            active={selectedComponent?.id === 'heel'}
            onSelect={onSelectComponent}
          />
        )}
      </group>

      {/* 6. TONGUE */}
      <group
        ref={(el) => (partRefs.current.tongue = el)}
        onClick={(e) => handlePartClick(e, SHOE_COMPONENTS_META[5])}
      >
        <mesh geometry={geometries.tongueGeo} material={materials.upper} castShadow />
        {/* Woven JODAX Tongue Crest */}
        <mesh position={[-0.08, 0.62 + collarExtra * 0.8, 0]} rotation={[0, 0, 0.45]} material={materials.accent} castShadow>
          <boxGeometry args={[0.14, 0.04, 0.18]} />
        </mesh>
        {showLabels && (
          <CalloutBadge
            position={SHOE_COMPONENTS_META[5].anchor}
            meta={SHOE_COMPONENTS_META[5]}
            active={selectedComponent?.id === 'tongue'}
            onSelect={onSelectComponent}
          />
        )}
      </group>

      {/* 7. LACES & EYELETS */}
      <group
        ref={(el) => (partRefs.current.laces = el)}
        onClick={(e) => handlePartClick(e, SHOE_COMPONENTS_META[6])}
      >
        {geometries.laceGeos.map((geo, idx) => (
          <mesh key={idx} geometry={geo} material={materials.laces} castShadow />
        ))}
        {eyelets.map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[Math.PI / 2, 0, 0]} material={materials.alloy} castShadow>
            <torusGeometry args={[0.025, 0.008, 8, 16]} />
          </mesh>
        ))}
        {/* Top Lace Knot */}
        <mesh position={[0.02, 0.56 + collarExtra * 0.35, 0]} material={materials.laces} castShadow>
          <sphereGeometry args={[0.042, 12, 12]} />
        </mesh>
        {showLabels && (
          <CalloutBadge
            position={SHOE_COMPONENTS_META[6].anchor}
            meta={SHOE_COMPONENTS_META[6]}
            active={selectedComponent?.id === 'laces'}
            onSelect={onSelectComponent}
          />
        )}
      </group>
    </group>
  );
}

function CalloutBadge({ position, meta, active, onSelect }) {
  return (
    <Html position={position} center distanceFactor={6} zIndexRange={[20, 0]}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect && onSelect(meta);
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 10px',
          borderRadius: '999px',
          background: active ? '#FF4D1C' : 'rgba(14, 14, 16, 0.86)',
          color: '#F6F4F0',
          border: active ? '1px solid #FF4D1C' : '1px solid rgba(255,255,255,0.2)',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.08em',
          whiteSpace: 'nowrap',
          boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
          cursor: 'pointer',
          transition: 'transform 0.2s ease, background 0.2s ease',
          transform: active ? 'scale(1.08)' : 'scale(1)',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: active ? '#FFFFFF' : '#FF4D1C',
          }}
        />
        {meta.shortLabel}
      </button>
    </Html>
  );
}
