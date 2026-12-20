import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ProceduralSneaker from './ProceduralSneaker';
import Shoe3DFallback from './Shoe3DFallback';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { evaluateTimeline } from '../../utils/threeHelpers';

const CAMERA_PRESETS = {
  hero: [2.8, 1.35, 3.35],
  front: [4.0, 0.75, 0.05],
  back: [-4.0, 0.85, 0.05],
  side: [0.05, 0.55, 4.1],
  top: [0.1, 4.15, 0.45],
};

function CameraRig({
  controlsRef,
  cameraPreset,
  zoomSignal,
  resetSignal,
  timelineEnabled,
  timelineTime,
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.hero));
  const lastPreset = useRef(cameraPreset);
  const lastZoomTick = useRef(0);
  const lastReset = useRef(0);
  const isTransitioning = useRef(false);

  useEffect(() => {
    if (lastPreset.current !== cameraPreset) {
      lastPreset.current = cameraPreset;
      const p = CAMERA_PRESETS[cameraPreset] || CAMERA_PRESETS.hero;
      targetPos.current.set(p[0], p[1], p[2]);
      isTransitioning.current = true;
    }
  }, [cameraPreset]);

  useEffect(() => {
    if (resetSignal !== lastReset.current) {
      lastReset.current = resetSignal;
      targetPos.current.set(...CAMERA_PRESETS.hero);
      isTransitioning.current = true;
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0);
      }
    }
  }, [resetSignal, controlsRef]);

  useEffect(() => {
    if (zoomSignal && zoomSignal.tick !== lastZoomTick.current) {
      lastZoomTick.current = zoomSignal.tick;
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      const step = zoomSignal.dir > 0 ? 0.55 : -0.55;
      const next = camera.position.clone().addScaledVector(dir, step);
      const dist = next.length();
      if (dist >= 1.9 && dist <= 6.2) {
        targetPos.current.copy(next);
        isTransitioning.current = true;
      }
    }
  }, [zoomSignal, camera]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (timelineEnabled) {
      const tl = evaluateTimeline(timelineTime);
      targetPos.current.set(tl.camPos[0], tl.camPos[1], tl.camPos[2]);
      camera.position.lerp(targetPos.current, 6 * dt);
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0);
        controlsRef.current.update();
      }
      return;
    }

    if (isTransitioning.current) {
      camera.position.lerp(targetPos.current, 6.5 * dt);
      if (camera.position.distanceTo(targetPos.current) < 0.025) {
        isTransitioning.current = false;
      }
      if (controlsRef.current) controlsRef.current.update();
    }
  });

  return null;
}

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function Shoe3DCanvas({
  product,
  colorId,
  exploded,
  selectedComponent,
  onSelectComponent,
  cameraPreset = 'hero',
  autoRotate = true,
  zoomSignal,
  resetSignal,
  timelineEnabled = false,
  timelineTime = 0,
  height = '100%',
  enableZoom = true,
}) {
  const webglSupported = useWebGLSupport();
  const controlsRef = useRef();

  const timelineState = timelineEnabled ? evaluateTimeline(timelineTime) : null;

  const fallbackEl = (
    <Shoe3DFallback product={product} colorId={colorId} exploded={exploded} />
  );

  if (!webglSupported) {
    return <div style={{ width: '100%', height }}>{fallbackEl}</div>;
  }

  return (
    <div style={{ width: '100%', height, position: 'relative' }}>
      <WebGLErrorBoundary fallback={fallbackEl}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: CAMERA_PRESETS.hero, fov: 36, near: 0.1, far: 50 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onPointerMissed={() => onSelectComponent && onSelectComponent(null)}
        >
          {/* Studio Lighting */}
          <ambientLight intensity={0.55} />
          <directionalLight
            position={[5, 7, 5]}
            intensity={1.35}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0005}
          />
          <directionalLight position={[-4, 3, -3]} intensity={0.55} color="#ffd7c7" />
          <spotLight position={[0, 6, -4]} intensity={0.7} angle={0.5} penumbra={0.8} />

          {/* Procedural Studio Environment (zero external network fetches) */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 0]}>
              <Lightformer
                form="rect"
                intensity={2.4}
                position={[0, 5, -2]}
                scale={[10, 4, 1]}
                color="#ffffff"
              />
              <Lightformer
                form="rect"
                intensity={1.4}
                position={[-5, 2, 2]}
                scale={[6, 3, 1]}
                color="#ffede6"
              />
              <Lightformer
                form="ring"
                intensity={1.1}
                position={[5, -1, 3]}
                scale={4}
                color="#e4e4e7"
              />
            </group>
          </Environment>

          <Suspense fallback={null}>
            <ProceduralSneaker
              paletteId={colorId}
              silhouette={product?.silhouette || 'runner'}
              explodeFactor={exploded ? 1 : 0}
              selectedComponent={selectedComponent}
              onSelectComponent={onSelectComponent}
              timelineState={timelineState}
            />
            <ContactShadows
              position={[0, -0.78, 0]}
              opacity={0.42}
              scale={6.5}
              blur={2.2}
              far={2.5}
              color="#0e0e10"
            />
          </Suspense>

          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={false}
            enableZoom={enableZoom}
            minDistance={1.9}
            maxDistance={6.2}
            minPolarAngle={0.2}
            maxPolarAngle={Math.PI / 2 + 0.12}
            autoRotate={autoRotate && !timelineEnabled && !exploded}
            autoRotateSpeed={1.15}
            enableDamping
            dampingFactor={0.07}
          />

          <CameraRig
            controlsRef={controlsRef}
            cameraPreset={cameraPreset}
            zoomSignal={zoomSignal}
            resetSignal={resetSignal}
            timelineEnabled={timelineEnabled}
            timelineTime={timelineTime}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
