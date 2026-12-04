import { useRef, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei/core/RoundedBox.js';
import { Group, Shape } from 'three';

type Point = [number, number, number];
const ink = '#483426',
  copper = '#ac502d',
  gold = '#d4a857',
  paper = '#f2dfbc',
  sage = '#81947b';

export function Panel({
  at = [0, 0, 0],
  size,
  color = paper,
  glass = false,
}: {
  at?: Point;
  size: Point;
  color?: string;
  glass?: boolean;
}) {
  return (
    <RoundedBox
      args={size}
      radius={Math.min(0.1, ...size.map((n) => n / 3))}
      smoothness={2}
      position={at}
    >
      <meshPhysicalMaterial
        color={color}
        roughness={glass ? 0.16 : 0.36}
        metalness={glass ? 0.15 : 0.08}
        transparent={glass}
        opacity={glass ? 0.77 : 1}
        clearcoat={glass ? 1 : 0.2}
      />
    </RoundedBox>
  );
}

function Bead({
  at,
  radius = 0.13,
  color = copper,
}: {
  at: Point;
  radius?: number;
  color?: string;
}) {
  return (
    <mesh position={at}>
      <sphereGeometry args={[radius, 18, 14]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Ring({
  radius,
  tube = 0.055,
  color = copper,
  at = [0, 0, 0],
  arc = Math.PI * 2,
}: {
  radius: number;
  tube?: number;
  color?: string;
  at?: Point;
  arc?: number;
}) {
  return (
    <mesh position={at}>
      <torusGeometry args={[radius, tube, 12, 72, arc]} />
      <meshStandardMaterial color={color} metalness={0.25} roughness={0.32} />
    </mesh>
  );
}

function MotionGroup({
  children,
  mode,
  phase = 0,
  at = [0, 0, 0],
}: {
  children: ReactNode;
  mode: 'fold' | 'orbit' | 'sweep' | 'focus' | 'rise' | 'spin' | 'flip';
  phase?: number;
  at?: Point;
}) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    const object = ref.current;
    if (!object) return;
    const time = clock.elapsedTime;
    switch (mode) {
      case 'fold':
        object.rotation.y = Math.sin(time * 0.7 + phase) * 0.4;
        break;
      case 'orbit':
        object.rotation.y = time * 0.45;
        break;
      case 'sweep':
        object.rotation.z = Math.sin(time * 0.7) * 0.55;
        break;
      case 'focus':
        object.position.y = at[1] + Math.sin(time * 0.9) * 0.38;
        break;
      case 'rise':
        object.scale.y = 0.82 + Math.sin(time + phase) * 0.18;
        break;
      case 'spin':
        object.rotation.z = phase + time * (phase ? -0.24 : 0.24);
        break;
      case 'flip':
        object.rotation.y = (1 - Math.cos(time * 0.55)) * Math.PI;
        break;
    }
  });
  return (
    <group ref={ref} position={at}>
      {children}
    </group>
  );
}

function WindowPanel({ dashboard = false }: { dashboard?: boolean }) {
  return (
    <group>
      <Panel size={[2.95, 1.95, 0.18]} color={ink} />
      <Panel at={[0, -0.08, 0.12]} size={[2.65, 1.42, 0.09]} />
      {[-1.16, -0.96, -0.76].map((x, i) => (
        <Bead key={x} at={[x, 0.8, 0.12]} radius={0.055} color={[copper, gold, sage][i]} />
      ))}
      {dashboard ? (
        <>
          <Panel at={[-0.88, -0.06, 0.21]} size={[0.56, 1.08, 0.1]} color={sage} />
          <Panel at={[0.35, 0.22, 0.21]} size={[1.42, 0.48, 0.12]} color={copper} />
          <Panel at={[0.02, -0.38, 0.21]} size={[0.76, 0.44, 0.12]} color={gold} />
          <Panel at={[0.83, -0.38, 0.21]} size={[0.6, 0.44, 0.12]} color={ink} />
        </>
      ) : (
        <>
          <Panel at={[-0.69, -0.04, 0.2]} size={[0.83, 0.85, 0.1]} color={copper} />
          {[0.27, 0, -0.27].map((y, i) => (
            <Panel key={y} at={[0.5, y, 0.2]} size={[1.03 - i * 0.15, 0.09, 0.08]} color={ink} />
          ))}
        </>
      )}
    </group>
  );
}

function Gear({ radius }: { radius: number }) {
  return (
    <group>
      <Ring radius={radius * 0.68} tube={radius * 0.31} color={gold} />
      {Array.from({ length: 12 }, (_, i) => (
        <group key={i} rotation-z={(i * Math.PI) / 6}>
          <Panel at={[0, radius, 0]} size={[radius * 0.27, radius * 0.32, 0.25]} color={gold} />
        </group>
      ))}
    </group>
  );
}

const shield = new Shape();
shield.moveTo(0, 0.97);
shield.lineTo(0.85, 0.64);
shield.lineTo(0.73, -0.2);
shield.quadraticCurveTo(0.65, -0.7, 0, -1);
shield.quadraticCurveTo(-0.65, -0.7, -0.73, -0.2);
shield.lineTo(-0.85, 0.64);
shield.closePath();

export function CategoryObjects({ scene }: { scene: string }) {
  switch (scene) {
    case 'folding-sitemap':
      return (
        <group>
          <Panel at={[0, 0.72, 0]} size={[1, 0.52, 0.22]} color={copper} />
          <Panel at={[0, 0.22, 0]} size={[0.07, 0.55, 0.07]} color={ink} />
          <Panel size={[2.24, 0.07, 0.07]} color={ink} />
          {[-1.1, 0, 1.1].map((x, i) => (
            <MotionGroup key={x} mode="fold" phase={i} at={[x, 0, 0]}>
              <Panel at={[0, -0.24, 0]} size={[0.07, 0.48, 0.07]} color={ink} />
              <Panel at={[0, -0.6, 0]} size={[0.88, 0.47, 0.22]} color={i === 1 ? gold : paper} />
            </MotionGroup>
          ))}
        </group>
      );
    case 'wireframe-layers':
    case 'code-layers':
      return (
        <group>
          {[-1, 0, 1].map((i) => (
            <group key={i} position={[i * 0.36, i * 0.28, i * 0.52]}>
              <Panel
                size={[2.28, 1.4, 0.13]}
                color={scene === 'code-layers' ? ink : paper}
                glass={i < 1}
              />
              {scene === 'code-layers' ? (
                [0, 1, 2, 3].map((n) => (
                  <Panel
                    key={n}
                    at={[-0.33 + (n % 2) * 0.2, 0.39 - n * 0.24, 0.1]}
                    size={[1.1 - n * 0.13, 0.07, 0.05]}
                    color={n % 2 ? sage : gold}
                  />
                ))
              ) : (
                <>
                  <Panel at={[-0.55, 0, 0.1]} size={[0.72, 0.9, 0.07]} color={sage} />
                  {[0.3, 0, -0.3].map((y) => (
                    <Panel key={y} at={[0.46, y, 0.1]} size={[0.85, 0.1, 0.06]} color={ink} />
                  ))}
                </>
              )}
            </group>
          ))}
        </group>
      );
    case 'browser-window':
      return <WindowPanel />;
    case 'dashboard-panels':
      return <WindowPanel dashboard />;
    case 'flipping-screen':
      return (
        <MotionGroup mode="flip">
          <WindowPanel />
          <group rotation-y={Math.PI}>
            <WindowPanel dashboard />
          </group>
        </MotionGroup>
      );
    case 'orbiting-parcel':
      return (
        <group>
          <group rotation-x={1.04}>
            <Ring radius={1.53} tube={0.035} color={gold} />
          </group>
          <MotionGroup mode="orbit">
            <group position={[0.88, 0, 0]}>
              <Panel size={[1.15, 1.15, 1.15]} color="#be8d5d" />
              <Panel size={[0.25, 1.17, 1.17]} color={paper} />
            </group>
          </MotionGroup>
        </group>
      );
    case 'content-blocks':
      return (
        <group>
          {[0, 1, 2].map((i) => (
            <group key={i} position={[(i - 1) * 0.24, 0.7 - i * 0.66, i * 0.18]}>
              <Panel size={[2.35, 0.56, 0.23]} />
              <Panel
                at={[-0.84, 0, 0.15]}
                size={[0.36, 0.32, 0.07]}
                color={[copper, gold, sage][i]}
              />
              <Panel at={[0.23, 0, 0.15]} size={[1.23, 0.08, 0.07]} color={ink} />
            </group>
          ))}
        </group>
      );
    case 'particle-orb':
      return (
        <MotionGroup mode="orbit">
          {Array.from({ length: 72 }, (_, i) => {
            const y = 1 - (i + 0.5) / 36,
              r = Math.sqrt(1 - y * y),
              angle = i * 2.39996;
            return (
              <Bead
                key={i}
                at={[1.28 * r * Math.cos(angle), 1.28 * y, 1.28 * r * Math.sin(angle)]}
                radius={0.064}
                color={i % 3 ? copper : gold}
              />
            );
          })}
          <Bead at={[0, 0, 0]} radius={0.57} color={gold} />
        </MotionGroup>
      );
    case 'connected-nodes':
      return (
        <group>
          <Bead at={[0, 0, 0]} radius={0.36} />
          {[0.15, 1.45, 2.65, 3.75, 5.25].map((a, i) => (
            <group key={a} rotation-z={a} rotation-y={i * 0.12}>
              <Panel at={[0.68, 0, 0]} size={[1.36, 0.055, 0.055]} color={ink} />
              <Bead at={[1.4, 0, 0]} radius={0.2} color={i % 2 ? sage : gold} />
            </group>
          ))}
        </group>
      );
    case 'lens-over-results':
      return (
        <group>
          {[0, 1, 2].map((i) => (
            <Panel
              key={i}
              at={[-0.25, 0.64 - i * 0.54, -0.2]}
              size={[2.15 - i * 0.22, 0.31, 0.18]}
            />
          ))}
          <group position={[0.34, 0.17, 0.36]} rotation-z={0.64}>
            <Ring radius={0.57} tube={0.1} />
            <Panel at={[0, -0.95, 0]} size={[0.17, 0.73, 0.18]} color={ink} />
          </group>
        </group>
      );
    case 'rising-bars':
      return (
        <group>
          <Panel at={[0, -0.95, 0]} size={[3, 0.13, 0.84]} color={ink} />
          {[0.55, 1.02, 1.49, 2.04].map((h, i) => (
            <MotionGroup key={h} mode="rise" at={[(i - 1.5) * 0.65, -0.86, 0]} phase={i * 0.45}>
              <Panel
                at={[0, h / 2, 0]}
                size={[0.48, h, 0.52]}
                color={[paper, sage, gold, copper][i]}
              />
            </MotionGroup>
          ))}
        </group>
      );
    case 'speed-dial':
      return (
        <group position-y={-0.38}>
          <Ring radius={1.23} tube={0.12} arc={Math.PI} color={gold} />
          {Array.from({ length: 9 }, (_, i) => (
            <group key={i} rotation-z={(i * Math.PI) / 8}>
              <Panel at={[1.01, 0, 0]} size={[0.17, 0.045, 0.08]} color={ink} />
            </group>
          ))}
          <MotionGroup mode="sweep">
            <group rotation-z={0.86}>
              <Panel at={[0.47, 0, 0.13]} size={[0.99, 0.085, 0.09]} color={copper} />
            </group>
          </MotionGroup>
          <Bead at={[0, 0, 0.15]} radius={0.16} color={ink} />
        </group>
      );
    case 'moving-focus-ring':
      return (
        <group>
          <Panel size={[2.55, 1.85, 0.14]} />
          {[-0.45, 0, 0.45].map((y) => (
            <Panel key={y} at={[0, y, 0.12]} size={[1.82, 0.18, 0.08]} color={sage} />
          ))}
          <MotionGroup mode="focus" at={[0, 0, 0.24]}>
            {[-1, 1].map((n) => (
              <group key={n}>
                <Panel at={[0, n * 0.2, 0]} size={[2.1, 0.065, 0.06]} color={copper} />
                <Panel at={[n * 1.02, 0, 0]} size={[0.065, 0.4, 0.06]} color={copper} />
              </group>
            ))}
          </MotionGroup>
        </group>
      );
    case 'shield-rings':
      return (
        <group>
          <Ring radius={1.29} tube={0.045} color={gold} />
          <group rotation-y={0.6}>
            <Ring radius={1.5} tube={0.03} color={sage} />
          </group>
          <mesh>
            <extrudeGeometry
              args={[
                shield,
                { depth: 0.18, bevelThickness: 0.05, bevelSize: 0.045, bevelSegments: 2 },
              ]}
            />
            <meshStandardMaterial color={copper} />
          </mesh>
        </group>
      );
    case 'server-pipeline':
      return (
        <group>
          {[-1, 0, 1].map((i) => (
            <group key={i} position={[i * 0.29, i * 0.59, 0]}>
              <Panel size={[2.2, 0.42, 0.76]} color={ink} />
              <Bead at={[-0.8, 0, 0.4]} radius={0.08} color={gold} />
              <Panel at={[0.31, 0, 0.4]} size={[1, 0.075, 0.06]} color={sage} />
              {i < 1 && <Panel at={[0.34, 0.31, 0]} size={[0.16, 0.3, 0.22]} color={copper} />}
            </group>
          ))}
        </group>
      );
    case 'gears':
      return (
        <group>
          <MotionGroup mode="spin" at={[-0.62, 0.15, 0]}>
            <Gear radius={0.76} />
          </MotionGroup>
          <MotionGroup mode="spin" phase={Math.PI / 12} at={[0.77, -0.32, 0]}>
            <Gear radius={0.6} />
          </MotionGroup>
        </group>
      );
    default:
      return null;
  }
}
