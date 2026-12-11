import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

const WebServiceCanvas = lazy(() => import('./WebServiceCanvas'));
let webGLAvailable: boolean | undefined;
function supportsWebGL() {
  if (webGLAvailable === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2');
    webGLAvailable = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return webGLAvailable;
}

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function WebServiceScene({ scene, icon: Icon }: { scene: string; icon: LucideIcon }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const query = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    function update() {
      setEnabled(query.matches && supportsWebGL());
    }
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const fallback =
    scene === 'hub' ? (
      <div className="ws-static-stack">
        {['Plan', 'Build', 'Grow', 'Run'].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    ) : (
      <div className="ws-emblem-face">
        <Icon size={84} strokeWidth={1.1} />
      </div>
    );
  return (
    <div aria-hidden="true" className="ws-emblem">
      {enabled ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <WebServiceCanvas scene={scene} />
          </Suspense>
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
