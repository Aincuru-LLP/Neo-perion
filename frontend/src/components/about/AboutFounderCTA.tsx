import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* ── Founder blob shape ───────────────────────────────────────────
   Points measured from the reference design (0–1 = bounding box),
   listed clockwise from the top. Turned into a smooth closed curve. */
const BLOB_POINTS: number[][] = [
  [0.310, 0.000], [0.456, 0.024], [0.561, 0.066], [0.680, 0.099],
  [0.812, 0.137], [0.918, 0.194], [0.984, 0.279], [1.000, 0.393],
  [0.997, 0.525], [0.984, 0.610], [0.971, 0.714], [0.931, 0.799],
  [0.852, 0.875], [0.746, 0.932], [0.614, 0.974], [0.482, 0.996],
  [0.350, 0.994], [0.218, 0.970], [0.125, 0.927], [0.053, 0.856],
  [0.013, 0.790], [0.000, 0.724], [0.007, 0.658], [0.046, 0.601],
  [0.079, 0.525], [0.095, 0.421], [0.095, 0.307], [0.106, 0.184],
  [0.139, 0.090], [0.192, 0.028],
];

function buildSmoothPath(pts: number[][]): string {
  const n = pts.length;
  const f = (v: number) => v.toFixed(4);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + 'Z';
}

const BLOB_PATH = buildSmoothPath(BLOB_POINTS);

function BlobOutline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute overflow-visible ${className}`}
      aria-hidden="true"
    >
      <path
        d={BLOB_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function AboutFounderCTA() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden bg-manuscript-rustDeep border-t border-b border-manuscript-rustDeep">
      {/* ── Background Elements ────────────────────────────────────── */}
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-manuscript-gold/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Clip path used to cut the founder photo into the blob */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="founderBlob" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-6xl relative z-10 w-full box-border">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-6 lg:col-span-5 w-full box-border font-sans"
          >
            {/* Eyebrow chip: glowing dot + gradient text */}
            <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#FFD38A]/40 bg-[#FFD38A]/10 px-4 py-2 font-sans text-[13px] md:text-[14px] font-extrabold uppercase tracking-[0.24em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD38A] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD38A]" />
              </span>
              <span className="bg-gradient-to-r from-[#FFF1CC] via-[#FFD38A] to-[#FF9F6B] bg-clip-text !text-transparent">
                08 · FOUNDER LETTER
              </span>
            </p>
            <h2 className="font-sans font-bold text-3xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-8 !text-manuscript-parchmentLight break-words">
              There is more<br />to the story.
            </h2>
            
            <div className="font-sans text-[16px] md:text-[18px] leading-[1.8] !text-manuscript-parchment/90 space-y-6 mb-12">
              <p>
                Why start AINCURU? What are we trying to build?
              </p>
              <p>
                And why do we believe technology must always begin with context?
              </p>
            </div>

            <Link
              to="/company/founder-letter"
              className="group relative inline-flex w-full sm:w-auto justify-center items-center gap-3 border border-manuscript-gold/40 px-4 sm:px-8 py-4 font-sans text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.2em] !text-manuscript-parchmentLight transition-all hover:border-manuscript-gold hover:bg-manuscript-gold/10 box-border"
            >
              <span className="text-center">Read the Founder Letter</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 !text-manuscript-gold" strokeWidth={2} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-6 lg:col-span-7 relative font-sans"
          >
            <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px]">
              {/* Thin wavy outlines around the blob */}
              <BlobOutline className="-left-[3%] -top-[2%] w-[106%] h-[104%] text-manuscript-gold/50" />
              <BlobOutline className="-left-[7%] -top-[1%] w-[106%] h-[103%] text-manuscript-gold/20 hidden sm:block" />

              {/* Blob-shaped photo */}
              <div
                className="relative aspect-[5/7] overflow-hidden bg-manuscript-ink/50"
                style={{ clipPath: 'url(#founderBlob)' }}
              >
                <div className="absolute inset-0 bg-manuscript-gold/10 mix-blend-color z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-manuscript-rustDeep via-transparent to-transparent z-10 pointer-events-none opacity-80" />

                <img
                  src="/images/founder.jpg"
                  alt="Founder of AINCURU"
                  className="w-full h-full object-cover object-top filter grayscale-[30%] sepia-[10%] contrast-[1.1]"
                />

                {/* Extra dark fade at the bottom so the name is clearly readable */}
                <div className="absolute inset-x-0 bottom-0 z-10 h-[42%] bg-gradient-to-t from-[#3b140a]/90 via-[#3b140a]/50 to-transparent pointer-events-none" />

                <div className="absolute bottom-[11%] left-[16%] z-20">
                  {/* Name: white-to-gold gradient with soft shadow */}
                  <p className="mb-3 bg-gradient-to-r from-white via-[#FFEBC2] to-[#FFC27A] bg-clip-text font-sans font-extrabold text-[28px] sm:text-[34px] !text-transparent leading-none tracking-tight [filter:drop-shadow(0_2px_10px_rgba(0,0,0,0.45))]">
                    Vasantharaj S
                  </p>
                  {/* Role: bigger gold-gradient pill */}
                  <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFE9B8] via-[#FFD38A] to-[#FFB36B] px-4 py-2 font-sans text-[13px] sm:text-[15px] font-extrabold uppercase tracking-[0.16em] !text-[#4a170a] shadow-[0_6px_18px_rgba(0,0,0,0.30)]">
                    <span className="text-[10px] leading-none">◆</span>
                    Founder & CEO
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}