import { motion } from 'framer-motion';
import { EASE } from './ui';

export default function ProjectVisual({ repo }: { repo: string }) {
  const gradientId = `pg-${repo}`;
  const stroke = `url(#${gradientId})`;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(139,92,246,0.24),transparent_60%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(196,181,253,0.16)_1px,transparent_1px)] [background-size:18px_18px]" />
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        {repo === 'Cardiac-arrhythmia-detection' && (
          <g>
            <path d="M0 170 H400" stroke="#C4B5FD" strokeOpacity="0.14" strokeWidth="1" />
            <motion.path
              d="M0 170 H72 L88 170 L100 100 L118 204 L136 128 L150 170 H212 L226 170 L240 140 L254 170 H400"
              fill="none"
              stroke={stroke}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            <circle cx="100" cy="100" r="5" fill="#C4B5FD" />
            <circle cx="100" cy="100" r="14" fill="none" stroke="#8B5CF6" strokeOpacity="0.45" />
            <circle cx="118" cy="204" r="4" fill="#8B5CF6" />
            <path d="M296 66 h46 M296 82 h30 M296 98 h38" stroke="#C4B5FD" strokeOpacity="0.24" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {repo === 'Cybernexus' && (
          <g>
            <g stroke="#C4B5FD" strokeOpacity="0.32" strokeWidth="1.2">
              <path d="M200 130 L120 78 M200 130 L292 72 M200 130 L312 172 M200 130 L118 186 M120 78 L292 72 M118 186 L312 172" />
            </g>
            <motion.path
              d="M200 98 l30 17 v34 l-30 17 -30 -17 v-34 z"
              fill="rgba(139,92,246,0.2)"
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            <circle cx="200" cy="130" r="8" fill="#8B5CF6" />
            {[[120, 78], [292, 72], [312, 172], [118, 186]].map(([cx, cy]) => (
              <g key={`${cx}-${cy}`}>
                <circle cx={cx} cy={cy} r="7" fill="none" stroke="#C4B5FD" strokeOpacity="0.55" />
                <circle cx={cx} cy={cy} r="3" fill="#C4B5FD" />
              </g>
            ))}
          </g>
        )}

        {repo === 'Second-Life-Final' && (
          <g>
            <circle cx="200" cy="130" r="74" fill="none" stroke="#8B5CF6" strokeOpacity="0.28" strokeDasharray="4 8" />
            <circle cx="200" cy="130" r="52" fill="none" stroke="#C4B5FD" strokeOpacity="0.18" />
            <motion.rect
              x="164" y="94" width="72" height="72" rx="20"
              fill="rgba(139,92,246,0.16)"
              stroke={stroke}
              strokeWidth="2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            <path d="M200 112 v36 M182 130 h36" stroke="#C4B5FD" strokeWidth="6" strokeLinecap="round" />
            <circle cx="274" cy="90" r="5" fill="#C4B5FD" />
            <circle cx="132" cy="176" r="4" fill="#8B5CF6" />
          </g>
        )}

        {repo === 'Construction-Site-Accident-Detection' && (
          <g>
            <g stroke="#C4B5FD" strokeOpacity="0.26" strokeWidth="1">
              <path d="M56 204 H344 M56 172 H344 M56 140 H344 M56 108 H344 M100 204 V72 M140 204 V72 M180 204 V72 M220 204 V72 M260 204 V72 M300 204 V72" />
            </g>
            <motion.path
              d="M100 72 L182 42 L300 72 L218 102 Z"
              fill="rgba(139,92,246,0.14)"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            <rect x="140" y="140" width="40" height="32" fill="rgba(139,92,246,0.36)" stroke="#C4B5FD" />
            <rect x="220" y="108" width="40" height="32" fill="rgba(139,92,246,0.2)" stroke="#8B5CF6" />
            <circle cx="260" cy="172" r="11" fill="none" stroke="#C4B5FD" strokeWidth="1.5" />
            <path d="M260 165 v8 M260 177 v1" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {repo === 'First-Attempt-Delivery-Date-Prediction' && (
          <g>
            <path d="M64 196 H336" stroke="#C4B5FD" strokeOpacity="0.22" strokeWidth="1" />
            <motion.path
              d="M64 196 C130 196 118 86 200 86 C282 86 270 196 336 196"
              fill="none"
              stroke={stroke}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="6 9"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            <circle cx="64" cy="196" r="7" fill="#8B5CF6" />
            <circle cx="336" cy="196" r="7" fill="#C4B5FD" />
            <circle cx="336" cy="196" r="16" fill="none" stroke="#C4B5FD" strokeOpacity="0.4" />
            <rect x="184" y="70" width="32" height="32" rx="8" fill="rgba(139,92,246,0.22)" stroke="#C4B5FD" strokeWidth="1.5" />
            <path d="M192 86 h16 M200 78 v16" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" />
            <g stroke="#C4B5FD" strokeOpacity="0.3" strokeWidth="1.2">
              <path d="M100 196 v-14 M168 196 v-14 M232 196 v-14 M300 196 v-14" />
            </g>
          </g>
        )}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
    </div>
  );
}
