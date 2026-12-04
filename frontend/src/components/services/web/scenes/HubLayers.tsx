import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CanvasTexture, Group, SRGBColorSpace } from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Panel } from './CategoryObjects';

function LayerLabel({ label }: { label: string }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 96;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#38291e';
    ctx.font = '600 64px system-ui';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 4, 47);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, [label]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={[-0.6, 0, 0.57]}>
      <planeGeometry args={[1.45, 0.36]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

export function HubLayers() {
  const group = useRef<Group>(null);
  const progress = useRef({ value: 0 });
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(progress.current, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: canvas.closest('header'),
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, [canvas]);
  useFrame(({ clock, pointer }, dt) => {
    if (!group.current) return;
    const blend = 1 - Math.exp(-8 * dt);
    group.current.rotation.y += (-0.28 + pointer.x * 0.2 - group.current.rotation.y) * blend;
    group.current.rotation.x += (0.21 - pointer.y * 0.12 - group.current.rotation.x) * blend;
    group.current.children.forEach((layer, i) => {
      layer.position.y =
        (1.5 - i) * (0.56 + progress.current.value * 0.42) +
        Math.sin(clock.elapsedTime * 0.55 + i) * 0.025;
      layer.position.x = (i - 1.5) * (0.14 + progress.current.value * 0.15);
    });
  });
  return (
    <group ref={group} rotation={[0.21, -0.28, 0]}>
      {['Plan', 'Build', 'Grow', 'Run'].map((label, i) => (
        <group key={label} position={[(i - 1.5) * 0.14, (1.5 - i) * 0.56, 0]}>
          <Panel
            size={[3.05, 0.45, 1.12]}
            color={['#e9bb85', '#e9ceb0', '#bbcdc1', '#e5c476'][i]}
            glass
          />
          <LayerLabel label={label} />
        </group>
      ))}
    </group>
  );
}
