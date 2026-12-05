import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { Layers, Network, Orbit } from 'lucide-react';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';
import type { ProductCategory } from '@/data/servicesData';
export type VisualStage = ProductCategory['stage'] | 'Hub';
const ShapeScene = lazy(() => import('./ShapeScene'));

function ShapeDrawing() {
  return <svg className="strategy-drawing" viewBox="0 0 300 240">
    <g stroke="#aa7550" strokeLinejoin="round">
      {[[150,98],[109,121],[191,121],[150,144],[150,52],[109,75],[191,75],[150,98]].map(([x,y],i) =>
        <g key={i} transform={'translate('+x+' '+y+')'}>
          <path d="M0 0 39 22 0 44-39 22Z" fill={i===6?'#da9269':'#efd1af'}/>
          <path d="M-39 22 0 44v43l-39-22Z" fill={i%3===0?'#b95e37':'#d6a379'}/>
          <path d="m0 44 39-22v43L0 87Z" fill={i%3===0?'#99472c':'#ba835e'}/>
        </g>)}
    </g>
  </svg>;
}

function HubCubeDrawing() {
  return <svg width="100%" height="100%" viewBox="28 39 130 130" stroke="#8e5033" strokeWidth=".85" strokeLinejoin="round">
    <path fill="#f0e2cb" d="M46 77 73 70 102 74 75 81Z M102 74 106 66 134 70 121 79Z"/>
    <path fill="#dcb38b" d="M73 70 96 65 106 66 102 74Z M75 81 102 74 121 79 110 87Z"/>
    <path fill="#e8ddc9" d="M46 78 75 82 74 115 48 108Z M48 110 74 117 73 145 49 137Z"/>
    <path fill="#ce8054" d="M77 82 110 87 108 122 76 115Z"/>
    <path fill="#d79a66" d="M76 117 108 124 107 155 75 146Z"/>
    <path fill="#a65a34" d="M111 87 123 78 122 111 109 122Z M109 124 122 112 121 139 108 155Z"/>
    <path fill="#d8ad86" d="M124 77 134 70 132 99 123 110Z"/>
    <path fill="#953b21" d="M123 112 132 100 131 127 122 139Z"/>
  </svg>;
}

export function StageVisual({ stage }: { stage: VisualStage }) {
  const [useCanvas, setUseCanvas] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container);
  useEffect(() => {
    const media = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    let supported: boolean | undefined;
    function update() {
      if (media.matches && supported === undefined) {
        const context = document.createElement('canvas').getContext('webgl2');
        supported = !!context;
        context?.getExtension('WEBGL_lose_context')?.loseContext();
      }
      setUseCanvas(media.matches && !!supported);
    }
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const Icon = stage === "Build" ? Layers : stage === "Engineer" ? Network : Orbit;
  const fallback = stage === "Hub" ? <HubCubeDrawing/> : stage === "Shape" ? <ShapeDrawing/> : <Icon className="strategy-drawing" strokeWidth={1}/>;
  return <div className="strategy-visual" ref={container} aria-hidden="true">
    {useCanvas ? <ErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}><ShapeScene active={inView} stage={stage}/></Suspense>
    </ErrorBoundary> : fallback}
  </div>;
}
