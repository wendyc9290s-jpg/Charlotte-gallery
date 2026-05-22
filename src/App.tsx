import { useState } from 'react';
import { motion } from 'framer-motion';
import { photos, byId, PAGE_ORDER } from './data/photos';
import type { Photo } from './data/photos';
import { PhotoCard } from './components/PhotoCard';
import { Lightbox } from './components/Lightbox';

// ── Fade-in on scroll ──────────────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1.1, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

const MONO: React.CSSProperties = {
  fontFamily: 'var(--mono)',
  fontSize: 10.5,
  letterSpacing: '0.18em',
  textTransform: 'lowercase',
};
const PAD = 'var(--plate-pad)';
const MAX = 1400;

// ── Top chrome bar ─────────────────────────────────────────────────────────────
function ChromeBar() {
  return (
    <header style={{
      position: 'relative', zIndex: 5,
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      padding: `28px ${PAD}`,
      ...MONO,
      color: 'var(--ivory-mute)',
    }}>
      <div style={{ display: 'flex', gap: 28 }}>
        <span>
          <span style={{
            display: 'inline-block', width: 5, height: 5, borderRadius: '50%',
            background: 'var(--ivory)', marginRight: 10,
            transform: 'translateY(-2px)', opacity: 0.85, verticalAlign: 'middle',
          }} />
          charlotte&nbsp;gallery
        </span>
        <span>vol.&nbsp;iii&nbsp;·&nbsp;mmxxvi</span>
      </div>
      <div>an editorial archive&nbsp;·&nbsp;updated weekly</div>
    </header>
  );
}

// ── Hero ───────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ position: 'relative', zIndex: 2, padding: `140px ${PAD} 180px`, maxWidth: MAX, margin: '0 auto' }}>
      <FadeIn style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 64, ...MONO, color: 'var(--ivory-dim)' }}>
        <span style={{ flex: '0 0 60px', height: 1, background: 'var(--ivory-ghost)', display: 'block' }} />
        <span>frontispiece&nbsp;·&nbsp;no.&nbsp;001</span>
      </FadeIn>

      <FadeIn delay={0.06}>
        <h1 style={{
          fontFamily: 'var(--serif)',
          fontWeight: 300,
          fontSize: 'clamp(72px, 11vw, 168px)',
          lineHeight: 0.92,
          letterSpacing: '-0.025em',
          margin: 0,
          color: 'var(--ivory)',
        }}>
          Charlotte<br />
          Gallery<span style={{ fontStyle: 'italic', color: 'var(--ivory-mute)' }}>.</span>
        </h1>
      </FadeIn>

      <FadeIn delay={0.24}>
        <p style={{
          marginTop: 40,
          fontFamily: 'var(--serif)',
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 'clamp(22px, 2.4vw, 32px)',
          color: 'var(--ivory-mute)',
          letterSpacing: '0.005em',
        }}>
          How do I see the world?
        </p>
      </FadeIn>

      <FadeIn delay={0.42}>
        <div style={{
          marginTop: 110,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 32,
          ...MONO,
          color: 'var(--ivory-dim)',
          borderTop: '1px solid var(--hairline)',
          paddingTop: 22,
        }}>
          {([
            ['editor', 'Charlotte'],
            ['medium', '35mm · digital · note'],
            ['frequency', 'as it arrives'],
            ['this volume', `${photos.length} plates · 6 cities`],
          ] as [string, string][]).map(([k, v]) => (
            <div key={k}>
              <b style={{ display: 'block', color: 'var(--ivory)', fontWeight: 400, marginBottom: 8, letterSpacing: '0.18em' }}>{k}</b>
              {v}
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

// ── Chapter marker ─────────────────────────────────────────────────────────────
function Chapter({ num, theme, desc }: { num: string; theme: string; desc: string }) {
  return (
    <section style={{
      position: 'relative', zIndex: 2,
      maxWidth: MAX, margin: '0 auto',
      padding: `80px ${PAD} 56px`,
      display: 'grid',
      gridTemplateColumns: '220px 1fr',
      gap: 56,
      alignItems: 'baseline',
    }}>
      <FadeIn>
        <div style={{ ...MONO, color: 'var(--ivory-dim)' }}>
          <em style={{ fontStyle: 'normal', color: 'var(--ivory)' }}>{num}.</em>&nbsp;&nbsp;{theme}
        </div>
      </FadeIn>
      <FadeIn delay={0.08}>
        <h2 style={{
          fontFamily: 'var(--serif)',
          fontWeight: 300,
          fontSize: 'clamp(28px, 3.2vw, 44px)',
          lineHeight: 1.15,
          letterSpacing: '-0.01em',
          margin: 0,
          color: 'var(--ivory)',
          maxWidth: 720,
        }}>
          {desc}
        </h2>
      </FadeIn>
    </section>
  );
}

// ── Pull quote ─────────────────────────────────────────────────────────────────
function PullQuote({ text, attr }: { text: string; attr: string }) {
  return (
    <section style={{
      maxWidth: MAX, margin: '0 auto',
      padding: `80px ${PAD}`,
      display: 'grid',
      gridTemplateColumns: '1fr 7fr 4fr',
      gap: 56,
      alignItems: 'baseline',
    }}>
      <FadeIn>
        <div style={{ ...MONO, color: 'var(--ivory-dim)', paddingTop: 14, borderTop: '1px solid var(--hairline)' }}>
          marginalia
        </div>
      </FadeIn>
      <FadeIn delay={0.08}>
        <blockquote style={{
          margin: 0,
          fontFamily: 'var(--serif)',
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 'clamp(28px, 3.2vw, 44px)',
          lineHeight: 1.2,
          color: 'var(--ivory)',
          letterSpacing: '-0.005em',
        }}>
          {text}
        </blockquote>
      </FadeIn>
      <FadeIn delay={0.16}>
        <div style={{ ...MONO, color: 'var(--ivory-dim)', paddingTop: 14, borderTop: '1px solid var(--hairline)' }}>
          — {attr}
        </div>
      </FadeIn>
    </section>
  );
}

// ── Interlude divider ──────────────────────────────────────────────────────────
function Divider({ photo, text, onClick }: { photo: Photo; text: string; onClick: () => void }) {
  return (
    <section style={{
      position: 'relative', zIndex: 2,
      background: 'var(--wine-deep)',
      padding: `140px ${PAD}`,
      margin: '80px 0',
      borderTop: '1px solid var(--hairline)',
      borderBottom: '1px solid var(--hairline)',
    }}>
      <div style={{
        maxWidth: MAX, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center',
      }}>
        <FadeIn>
          <div style={{
            fontFamily: 'var(--serif)', fontStyle: 'italic',
            fontSize: 'clamp(22px, 2.2vw, 30px)', lineHeight: 1.35,
            color: 'var(--ivory)', maxWidth: 460,
          }}>
            <span style={{ display: 'block', ...MONO, fontStyle: 'normal', color: 'var(--ivory-dim)', marginBottom: 22 }}>
              interlude · plate ix
            </span>
            {text}
          </div>
        </FadeIn>
        <FadeIn delay={0.12} style={{ maxWidth: 360, marginLeft: 'auto' }}>
          <PhotoCard photo={photo} aspectRatio="4/5" onClick={onClick} />
        </FadeIn>
      </div>
    </section>
  );
}

// ── Index of plates ────────────────────────────────────────────────────────────
function IndexList() {
  return (
    <section style={{
      position: 'relative', zIndex: 2,
      maxWidth: MAX, margin: '0 auto',
      padding: `100px ${PAD} 60px`,
      display: 'grid', gridTemplateColumns: '220px 1fr', gap: 56,
      borderTop: '1px solid var(--hairline)',
    }}>
      <FadeIn>
        <h3 style={{ ...MONO, color: 'var(--ivory)', fontWeight: 400, margin: 0 }}>index of plates</h3>
      </FadeIn>
      <FadeIn delay={0.1}>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, columns: 2, columnGap: 56 }}>
          {PAGE_ORDER.map((id, i) => {
            const p = byId[id];
            if (!p) return null;
            return (
              <li key={id} style={{
                display: 'grid',
                gridTemplateColumns: '28px 1fr auto',
                gap: 14,
                fontFamily: 'var(--serif)',
                fontStyle: 'italic',
                fontSize: 16,
                color: 'var(--ivory-mute)',
                padding: '8px 0',
                borderBottom: '1px solid var(--hairline)',
                breakInside: 'avoid',
              }}>
                <span style={{ ...MONO, fontStyle: 'normal', fontSize: 10, paddingTop: 4 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{p.title}</span>
                <span style={{ ...MONO, fontStyle: 'normal', fontSize: 10, paddingTop: 4 }}>
                  {p.location.toLowerCase()}, {p.date.toLowerCase()}
                </span>
              </li>
            );
          })}
        </ol>
      </FadeIn>
    </section>
  );
}

// ── Plate wrapper ──────────────────────────────────────────────────────────────
function Plate({ children }: { children: React.ReactNode }) {
  return (
    <section style={{ position: 'relative', zIndex: 2, maxWidth: MAX, margin: '0 auto', padding: `0 ${PAD} 120px` }}>
      {children}
    </section>
  );
}

// ── App ────────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState<Photo | null>(null);
  const open = (id: string) => { const p = byId[id]; if (p) setActive(p); };

  return (
    <div style={{ minHeight: '100vh' }}>
      <ChromeBar />
      <Hero />

      {/* Chapter I */}
      <Chapter num="I" theme="quiet rooms, slow afternoons"
        desc="Photographs taken in places I keep returning to — sometimes only for the light at a particular hour." />
      <Plate>
        <div className="cluster">
          <FadeIn className="c1-a"><PhotoCard photo={byId.p01} aspectRatio="3/4" onClick={() => open('p01')} /></FadeIn>
          <FadeIn className="c1-b" delay={0.12}><PhotoCard photo={byId.p03} aspectRatio="3/4" onClick={() => open('p03')} /></FadeIn>
          <FadeIn className="c1-c" delay={0.22}><PhotoCard photo={byId.p04} aspectRatio="1/1" onClick={() => open('p04')} /></FadeIn>
        </div>
      </Plate>

      <PullQuote text="A photograph is only a record of attention. I am trying to learn how to pay it." attr="notebook, jan 2026" />

      {/* Chapter II */}
      <Chapter num="II" theme="the long afternoon"
        desc="One frame held longer than the others. An anchor for the rest of the page." />
      <Plate>
        <div className="cluster">
          <FadeIn className="c2-anchor"><PhotoCard photo={byId.p02} aspectRatio="16/10" onClick={() => open('p02')} /></FadeIn>
          <FadeIn className="c2-companion" delay={0.18}><PhotoCard photo={byId.p06} aspectRatio="3/4" onClick={() => open('p06')} /></FadeIn>
        </div>
      </Plate>

      {/* Chapter III */}
      <Chapter num="III" theme="rooms with no one in them"
        desc="Interiors. What a place looks like when it isn't trying." />
      <Plate>
        <div className="cluster">
          <FadeIn className="c3-a"><PhotoCard photo={byId.p08} aspectRatio="4/5" onClick={() => open('p08')} /></FadeIn>
          <FadeIn className="c3-b" delay={0.14}><PhotoCard photo={byId.p07} aspectRatio="1/1" onClick={() => open('p07')} /></FadeIn>
        </div>
      </Plate>

      {/* Interlude */}
      <Divider
        photo={byId.p15}
        text="I have been keeping a small habit of photographing things just before they leave the room."
        onClick={() => open('p15')}
      />

      {/* Chapter IV */}
      <Chapter num="IV" theme="a brief inventory"
        desc="Three notes from the same week. Read them in any order." />
      <Plate>
        <div className="cluster">
          <FadeIn className="c4-a"><PhotoCard photo={byId.p10} aspectRatio="3/4" onClick={() => open('p10')} /></FadeIn>
          <FadeIn className="c4-b" delay={0.12}><PhotoCard photo={byId.p09} aspectRatio="4/3" onClick={() => open('p09')} /></FadeIn>
          <FadeIn className="c4-c" delay={0.22}><PhotoCard photo={byId.p11} aspectRatio="3/4" onClick={() => open('p11')} /></FadeIn>
        </div>
      </Plate>

      <PullQuote text="Everything I love is small — a corner of a room, the side of a face, the hour before the sun moves." attr="notebook, nov 2025" />

      {/* Chapter V */}
      <Chapter num="V" theme="a single page" desc="One photograph, deliberately alone." />
      <Plate>
        <div className="cluster">
          <FadeIn className="c5-a"><PhotoCard photo={byId.p17} aspectRatio="4/5" onClick={() => open('p17')} /></FadeIn>
        </div>
      </Plate>

      {/* Chapter VI */}
      <Chapter num="VI" theme="late entries"
        desc="Photographs from the same trip, separated by a few quiet days." />
      <Plate>
        <div className="cluster">
          <FadeIn className="c6-a"><PhotoCard photo={byId.p14} aspectRatio="1/1" onClick={() => open('p14')} /></FadeIn>
          <FadeIn className="c6-b" delay={0.14}><PhotoCard photo={byId.p13} aspectRatio="4/5" onClick={() => open('p13')} /></FadeIn>
        </div>
      </Plate>

      <IndexList />

      <footer style={{
        position: 'relative', zIndex: 2,
        maxWidth: MAX, margin: '0 auto',
        padding: `60px ${PAD} 80px`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        ...MONO, color: 'var(--ivory-dim)',
      }}>
        <div>
          charlotte gallery&nbsp;·&nbsp;©&nbsp;
          <em style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 14, letterSpacing: 0, textTransform: 'none', color: 'var(--ivory-mute)' }}>
            an archive in progress
          </em>
        </div>
        <div>set in cormorant garamond &amp; jetbrains mono</div>
      </footer>

      <Lightbox photo={active} onClose={() => setActive(null)} onNavigate={open} />
    </div>
  );
}
