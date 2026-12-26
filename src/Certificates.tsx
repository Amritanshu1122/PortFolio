import { useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { certificates } from './config';

const d = 'https://drive.google.com';
const local = (id: string) => `./certificates/${id}.jpg`;

function Thumb({ id }: { id: string }) {
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading');
  return (
    <span className={`thumb mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-bg ${state === 'loading' ? 'animate-pulse' : ''}`}>
      {state === 'missing' ? <span className="flex flex-col items-center gap-2 text-sm text-soft"><Award />Open to view certificate</span>
        : <img src={local(id)} alt="" loading="lazy" onLoad={() => setState('ok')} onError={() => setState('missing')} className={`h-full w-full object-contain ${state === 'ok' ? '' : 'opacity-0'}`} />}
    </span>
  );
}
type Cert = (typeof certificates)[number];

export default function Certificates() {
  const [filter, setFilter] = useState('All');
  const [cert, setCert] = useState<Cert | null>(null);
  const [zoom, setZoom] = useState(1);
  const [broken, setBroken] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const open = (c: Cert) => { setCert(c); setZoom(1); setBroken(false); dialog.current?.showModal(); };
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {['All', 'Internships', 'Courses', 'Job Simulations', 'Achievements'].map(f => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`btn ${filter === f ? 'border-teal text-teal' : ''}`}>{f}</button>
        ))}
      </div>
      <div key={filter} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.filter(c => filter === 'All' || c[0] === filter).map(c => {
          const [cat, title, issuer, id] = c;
          return (
            <button key={id} onClick={() => open(c)} className={`card cert pop flex flex-col text-left ${cat === 'Achievements' ? 'border-amber-400' : ''}`}>
              <Thumb id={id} />
              <span className="flex items-center gap-1 font-mono text-xs text-sky">{cat === 'Achievements' && <Award size={14} className="text-amber-400" />}{cat}</span>
              <span className="my-1 font-head font-bold">{title}</span>
              <span className="mb-3 text-sm text-soft">{issuer}</span>
              <span className="btn mt-auto self-start">View Certificate</span>
            </button>
          );
        })}
      </div>
      <dialog ref={dialog} aria-label={cert?.[1]} onClose={() => setCert(null)} className="w-[min(960px,95vw)] rounded-xl border border-line bg-card p-4 text-ink">
        {cert && (
          <>
            <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
              <h3 className="mr-auto text-base">{cert[1]}</h3>
              {cert[4] && <><button className="btn" aria-label="Zoom out" onClick={() => setZoom(z => Math.max(1, z - 0.5))}>−</button><button className="btn" aria-label="Zoom in" onClick={() => setZoom(z => Math.min(3, z + 0.5))}>+</button></>}
              <a className="btn" href={`${d}/uc?export=download&id=${cert[3]}`}>Download Certificate</a>
              <a className="btn" href={`${d}/file/d/${cert[3]}/view`} target="_blank" rel="noopener noreferrer">Open in New Tab</a>
              <button className="btn" onClick={() => dialog.current?.close()}>Close</button>
            </div>
            <div className="h-[68vh] overflow-auto">
              {cert[4] && !broken
                ? <img src={local(cert[3])} onError={() => setBroken(true)} alt={cert[1] + ' certificate'} style={{ width: zoom * 100 + '%', maxWidth: 'none' }} />
                : <iframe src={`${d}/file/d/${cert[3]}/preview`} title={cert[1]} className="h-full w-full" />}
            </div>
            <p className="mt-2 text-xs text-soft">Preview not loading? Use Open in New Tab.</p>
          </>
        )}
      </dialog>
    </>
  );
}
