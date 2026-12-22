import CaseSection from './CaseSection';

const prose = 'max-w-[62ch]';
const bulletList = `${prose} list-disc space-y-2 pl-5`;

function Part({ title, text }) {
  if (!text) return null;
  return (
    <>
      <h3 className="mt-7 text-lg font-bold">{title}</h3>
      <p className={`mt-2 ${prose}`}>{text}</p>
    </>
  );
}

export function Context({ project }) {
  return (
    <CaseSection id="context" title="Context">
      <p className={prose}>{project.overview ?? project.summary}</p>
      <Part title="The challenge" text={project.problem} />
      <Part title="What I built" text={project.solution} />
    </CaseSection>
  );
}

export function SystemFlow({ architecture }) {
  const steps = architecture.split('→').map((step) => step.trim());
  return (
    <CaseSection id="system" title="How it fits together">
      <ol className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step} className="border-t-2 border-control pt-2">
            <span className="block text-sm tabular-nums text-muted">Step {index + 1}</span>
            <span className="block font-medium">{step}</span>
          </li>
        ))}
      </ol>
    </CaseSection>
  );
}

export function TechnicalDetail({ details }) {
  return (
    <CaseSection id="detail" title="Technical detail">
      <dl>
        {details.map((detail) => (
          <div key={detail.label} className="grid gap-x-8 gap-y-1 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <dt className="font-bold">{detail.label}</dt>
            <dd className={prose}>{detail.value}</dd>
          </div>
        ))}
      </dl>
    </CaseSection>
  );
}

export function Features({ features }) {
  return (
    <CaseSection id="features" title="Features">
      <div className="space-y-6">
        {features.map((feature) => (
          <div key={feature.title} className={prose}>
            <h3 className="text-lg font-bold">{feature.title}</h3>
            <p className="mt-1">{feature.desc}</p>
          </div>
        ))}
      </div>
    </CaseSection>
  );
}

export function Contribution({ individual, team }) {
  return (
    <CaseSection id="role" title="My part">
      {individual && <p className={prose}>{individual}</p>}
      <Part title="Working with the team" text={team} />
    </CaseSection>
  );
}

export function Results({ highlight, outcomes = [], stats }) {
  return (
    <CaseSection id="results" title="Results">
      {highlight && (
        <>
          <p className={`${prose} text-xl font-bold leading-snug`}>{highlight.value} {highlight.label}</p>
          <p className="mt-1 text-sm text-muted">{highlight.note}</p>
        </>
      )}
      <ul className={`mt-5 ${bulletList}`}>
        {outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
      </ul>
      {stats && (
        <dl className="mt-7">
          {stats.map((stat) => (
            <div key={stat.label} className="grid gap-x-8 border-t border-line py-3 sm:grid-cols-[11rem_6rem_minmax(0,1fr)]">
              <dt className="font-bold">{stat.label}</dt>
              <dd>{stat.value}</dd>
              <dd className="text-muted">{stat.sub}</dd>
            </div>
          ))}
        </dl>
      )}
    </CaseSection>
  );
}

export function Notes({ id, title, items }) {
  return (
    <CaseSection id={id} title={title}>
      <ul className={bulletList}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </CaseSection>
  );
}
