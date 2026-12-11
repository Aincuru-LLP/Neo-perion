import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei/core/RoundedBox';
import { Edges } from '@react-three/drei/core/Edges';
import { BoxGeometry, Group, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three';
import { Line } from '@react-three/drei/core/Line';
import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import type { VisualStage } from './StageVisual';

const blocks = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x,y,z] as const)));
const tones = ['#b96d49','#eed3af','#d09c72','#f2dfc4','#a84a28','#c78257','#e0b390','#b96d49'];

function ShapeAssembly() {
  const group = useRef<Group>(null);
  const materials = useRef<Array<MeshStandardMaterial | null>>([]);
  const time = useRef(0);
  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    time.current += Math.min(delta, .08);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, -.61 + pointer.x*.13, 4, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, .36 - pointer.y*.09, 4, delta);
    group.current.children.forEach((block, i) => {
      const progress = MathUtils.smoothstep(time.current - i*.065, .25, 2.25);
      const [x,y,z] = blocks[i];
      const spacing = .515 + (1-progress)*.33;
      block.position.set(x*spacing,y*spacing,z*spacing);
      block.rotation.z = (1-progress)*x*y*.18;
      const material = materials.current[i];
      if (material) material.opacity = progress;
    });
  });
  return <group ref={group} rotation={[.36,-.61,0]}>
    {blocks.map(([x,y,z],i) => <group key={i} position={[x*.845,y*.845,z*.845]}>
      <RoundedBox args={[.98,.98,.98]} radius={.06} smoothness={3}>
        <meshStandardMaterial ref={m=>{materials.current[i]=m;}} color={tones[i]} roughness={.63} transparent opacity={0}/>
      </RoundedBox>
      <mesh><boxGeometry args={[.965,.965,.965]}/><meshBasicMaterial visible={false}/><Edges color="#925a3d"/></mesh>
    </group>)}
  </group>;
}

function HubCube() {
  const canvas = useThree(state => state.gl.domElement);
  const cursor = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const hero = canvas.closest('section');
    if (!hero) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = hero.getBoundingClientRect();
      cursor.current.x = 2 * (event.clientX - rect.left) / rect.width - 1;
      cursor.current.y = 2 * (event.clientY - rect.top) / rect.height - 1;
    };
    const reset = () => { cursor.current = { x: 0, y: 0 }; };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
    };
  }, [canvas]);
  const group = useRef<Group>(null);
  const pieces = useRef<Array<Mesh<BoxGeometry, MeshBasicMaterial[]> | null>>([]);
  const elapsed = useRef(0);
  useFrame((_, delta) => {
    if (!group.current) return;
    if (elapsed.current < 2.8) {
      elapsed.current += Math.min(delta, .08);
      pieces.current.forEach((piece, i) => {
        if (!piece) return;
        const t = elapsed.current - i * .045;
        const spread = 1 - MathUtils.smoothstep(t, .3, 2.4);
        const fill = MathUtils.smoothstep(t, .7, 2.2);
        const [x, y, z] = blocks[i];
        const spacing = .49 + .33 * spread;
        piece.position.set(x * spacing, y * spacing, z * spacing);
        piece.rotation.set(y * z * .21 * spread, x * y * .26 * spread, x * z * .18 * spread);
        for (const face of piece.material) {
          face.opacity = fill;
          face.transparent = fill < 1;
          face.depthWrite = fill === 1;
        }
      });
    }
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, .32 + cursor.current.y*.22, 8, delta);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, -.42 + cursor.current.x*.4, 8, delta);
  });
  return <group ref={group} rotation={[.32,-.42,0]} scale={1.08}>
      {blocks.map(([x,y,z], i) => {
        const front = x < 0 ? '#e8ddc9' : y > 0 ? '#ce8054' : '#d79a66';
        const top = x === z ? '#dcb38b' : '#f0e2cb';
        const side = z > 0 ? '#a65a34' : y > 0 ? '#d8ad86' : '#953b21';
        return <mesh key={i} ref={piece => { pieces.current[i] = piece; }}
          position={[x*.82,y*.82,z*.82]} rotation={[y*z*.21,x*y*.26,x*z*.18]}>
          <boxGeometry args={[.96,.96,.96]}/>
          {[side, side, top, top, front, front].map((color, face) =>
            <meshBasicMaterial key={face} attach={'material-' + face} color={color} toneMapped={false}
              transparent opacity={0} depthWrite={false}/>
          )}
          <Edges color="#8e5033"/>
        </mesh>;
      })}
  </group>;
}

const network: [number, number, number][] = [[-.95,-.5,0],[.1,.85,0],[.95,-.35,0],[0,-.2,.6]];

function StageObject({ stage }: { stage: VisualStage }) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += Math.min(delta, .08);
    group.current.rotation.y = -.35 + .23 * Math.sin(elapsed.current * .5);
    if (stage === 'Build') group.current.children.forEach((block, i) => {
      block.position.y = (i - 1) * .56 + (1 - MathUtils.smoothstep(elapsed.current - i*.2, 0, 1.6)) * .9;
    });
    if (stage === 'Launch & Grow') group.current.rotation.z = elapsed.current * .45;
  });
  if (stage === 'Hub') return <HubCube/>;
  if (stage === 'Shape') return <ShapeAssembly/>;
  return <group ref={group} rotation={[.25,-.35,0]}>
    {stage === 'Build' && ['#53663d','#849064','#b1b88a'].map((color, i) =>
      <RoundedBox key={color} args={[1.7,.52,1.45]} radius={.11} position={[0,(i-1)*.56,0]}>
        <meshStandardMaterial color={color}/>
      </RoundedBox>)}
    {stage === 'Engineer' && <>
      {network.map((point,i) => <mesh key={i} position={point}><sphereGeometry args={[.2,16,12]}/><meshStandardMaterial color="#395f70"/></mesh>)}
      {network.slice(0,3).map((point,i) => <Line key={i} points={[point,network[3],network[(i+1)%3],point]} color="#558394" lineWidth={2}/>)}
    </>}
    {stage === 'Launch & Grow' && <>
      <mesh><torusGeometry args={[1,.045,10,64]}/><meshStandardMaterial color="#80435b"/></mesh>
      <mesh position={[1,0,0]}><sphereGeometry args={[.24,16,12]}/><meshStandardMaterial color="#a35f79"/></mesh>
    </>}
  </group>;
}

export default function ShapeScene({active, stage}: {active: boolean; stage: VisualStage}) {
  return <Canvas frameloop={active ? 'always' : 'never'} camera={{position:[0,0,6.2], fov:37}} dpr={[1,1.5]} gl={{alpha:true,antialias:true}}>
    <ambientLight intensity={1.15}/><hemisphereLight args={['#fff3de','#ac8365',1.4]}/>
    <directionalLight position={[-3,5,5]} intensity={2.6}/><StageObject stage={stage}/>
  </Canvas>;
}
