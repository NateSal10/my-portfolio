import { CircleCheck } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/profile';

function Card({ title, children }) {
  return (
    <div className="rounded-xl border border-line bg-sheet p-3.5">
      <h2 className="text-[0.9375rem] font-bold">{title}</h2>
      <div className="mt-1.5 text-sm leading-snug">{children}</div>
    </div>
  );
}

function Certification({ name, detail, logo }) {
  return (
    <li className="flex items-center gap-3">
      {logo ? (
        // The mark is drawn for a white ground in both themes.
        <span className="flex h-8 w-[4.5rem] shrink-0 items-center justify-center rounded-lg bg-[#ffffff] px-1">
          <img src={logo} alt="" width="198" height="43" className="h-auto w-full" />
        </span>
      ) : (
        <span className="flex w-[4.5rem] shrink-0 justify-center text-accent">
          <CircleCheck size={18} aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0">
        <span className="block font-medium">{name}</span>
        <span className="block text-muted">{detail}</span>
      </span>
    </li>
  );
}

export default function Credentials({ className = '' }) {
  return (
    <div className={`grid content-start gap-3 ${className}`}>
      <Card title="Education">
        <p className="font-medium">{EDUCATION.degree}</p>
        <p className="text-muted">{EDUCATION.school}</p>
        <p className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="font-bold text-accent">GPA: {EDUCATION.gpa}</span>
          <span className="text-muted">{EDUCATION.expected}</span>
        </p>
      </Card>
      <Card title="Certifications">
        <ul className="mt-2.5 space-y-2.5">
          {CERTIFICATIONS.map((certification) => <Certification key={certification.name} {...certification} />)}
        </ul>
      </Card>
    </div>
  );
}
