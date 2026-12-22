import { AlertTriangle, CheckCircle, Database, Eye, Terminal, Zap } from 'lucide-react';
import MicrosoftMark from './MicrosoftMark';

const MARKS = {
  'zero-day-response': { Icon: AlertTriangle, color: '#b91c1c' },
  pentest: { Icon: Terminal, color: '#c2410c' },
  'homesphere-erm': { Icon: CheckCircle, color: '#0f766e' },
  'trading-simulator': { Icon: Zap, color: '#0369a1' },
  'student-data-system': { Icon: Database, color: '#a16207' },
  'windows-monitoring': { Icon: Eye, color: '#15803d' },
};
const FALLBACK = { Icon: Terminal, color: '#475569' };

/** A small solid tile that tells projects apart at a glance. */
export default function ProjectMark({ project }) {
  const tile = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl';
  if (project.sponsor === 'Microsoft') {
    return (
      <span className={`${tile} border border-line bg-wash [&>svg]:h-6 [&>svg]:w-6`}>
        <MicrosoftMark />
      </span>
    );
  }
  const { Icon, color } = MARKS[project.id] ?? FALLBACK;
  return (
    <span className={`${tile} text-[#ffffff]`} style={{ background: color }}>
      <Icon size={22} aria-hidden="true" />
    </span>
  );
}
