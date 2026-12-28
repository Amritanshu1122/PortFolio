import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Minus, Plus, X } from 'lucide-react';
import { certificateFilters, certificates } from '../config';

const drive = 'https://drive.google.com';
const local = (id: string) => `./certificates/${id}.jpg`;

function Thumb({ id }: { id: string }) {
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading');
  return (
    <span className={`cert-thumb relative mb-3 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-line/70 bg-obsidian ${state === 'loading' ? 'animate-pulse' : ''}`}>
      {state === 'missing' ? (
        <span className="flex flex-col items-center gap-2 px-3 text-center text-sm text-soft">
          <Award size={22} aria-hidden="true" />Open to view certificate
        </span>
      ) : (
        <img
          src={local(id)}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('missing')}
          className={`h-full w-full object-contain ${state === 'ok' ? '' : 'opacity-0'}`}
        />
      )}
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

  const open = (c: Cert) => {
    setCert(c);
    setZoom(1);
    setBroken(false);
    dialog.current?.showModal();
  };

  const filtered = certificates.filter(c => filter === 'All' || c[0] === filter);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
        {certificateFilters.map(f => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition duration-200 ${
              filter === f ? 'border-violet bg-violet font-semibold text-obsidian' : 'border-line bg-panel/50 text-soft hover:border-violet/50 hover:text-ink'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div
        key={filter}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map(c => {
          const [cat, title, issuer, id] = c;
          return (
            <button
              key={id}
              type="button"
              onClick={() => open(c)}
              className="cert-card glass flex flex-col rounded-2xl p-3 text-left transition duration-300 hover:-translate-y-1 hover:border-violet/50"
            >
              <Thumb id={id} />
              <span className="flex items-center gap-1.5 px-1 font-mono text-[11px] uppercase tracking-wider text-violet-soft">
                {cat === 'Achievements' && <Award size={13} aria-hidden="true" />}
                {cat}
              </span>
              <span className="mt-1.5 px-1 font-head text-base font-bold leading-snug text-ink">{title}</span>
              <span className="mt-1 px-1 text-sm text-soft">{issuer}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 px-1 text-sm font-medium text-violet-soft">
                View certificate <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </motion.div>

      <dialog
        ref={dialog}
        aria-label={cert?.[1]}
        onClose={() => setCert(null)}
        onClick={event => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto w-[min(980px,95vw)] overflow-hidden rounded-2xl border border-line bg-panel p-0 text-ink shadow-2xl"
      >
        {cert && (
          <div className="flex max-h-[92vh] flex-col">
            <div className="flex flex-wrap items-center gap-2 border-b border-line p-4 text-sm">
              <h3 className="mr-auto min-w-0 text-base font-semibold">{cert[1]}</h3>
              {cert[4] && !broken && (
                <>
                  <button type="button" className="icon-btn h-9 w-9" aria-label="Zoom out" onClick={() => setZoom(z => Math.max(1, z - 0.5))}>
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <button type="button" className="icon-btn h-9 w-9" aria-label="Zoom in" onClick={() => setZoom(z => Math.min(3, z + 0.5))}>
                    <Plus size={16} aria-hidden="true" />
                  </button>
                </>
              )}
              <a className="btn-outline px-4 py-2" href={`${drive}/uc?export=download&id=${cert[3]}`}>Download Certificate</a>
              <a className="btn-outline px-4 py-2" href={`${drive}/file/d/${cert[3]}/view`} target="_blank" rel="noopener noreferrer">Open in New Tab</a>
              <button type="button" className="icon-btn h-9 w-9" onClick={() => dialog.current?.close()} aria-label="Close certificate">
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="bg-obsidian/60 p-3 sm:p-4">
              <div className="h-[66vh] overflow-auto rounded-xl">
                {cert[4] && !broken ? (
                  <img
                    src={local(cert[3])}
                    onError={() => setBroken(true)}
                    alt={cert[1] + ' certificate'}
                    style={{ width: zoom * 100 + '%', maxWidth: 'none' }}
                    className="mx-auto h-auto rounded-lg"
                  />
                ) : (
                  <iframe src={`${drive}/file/d/${cert[3]}/preview`} title={cert[1]} className="h-full w-full rounded-lg" loading="lazy" />
                )}
              </div>
            </div>
            <p className="border-t border-line px-4 py-2.5 text-xs text-soft">Preview not loading? Use Open in New Tab.</p>
          </div>
        )}
      </dialog>
    </>
  );
}
