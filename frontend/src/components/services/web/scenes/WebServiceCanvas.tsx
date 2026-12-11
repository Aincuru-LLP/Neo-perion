import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CategoryObjects } from './CategoryObjects';
import { HubLayers } from './HubLayers';

export default function WebServiceCanvas({ scene }: { scene: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={container} className="ws-canvas" data-scene={scene}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 6.7], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[3, 5, 6]} intensity={2.8} />
        <directionalLight position={[-4, -1, 2]} color="#ebc28e" intensity={1.3} />
        {scene === 'hub' ? (
          <HubLayers />
        ) : (
          <group rotation={[0.12, -0.22, -0.04]}>
            <CategoryObjects scene={scene} />
          </group>
        )}
      </Canvas>
    </div>
  );
}
