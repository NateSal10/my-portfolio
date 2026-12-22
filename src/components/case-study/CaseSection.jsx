export default function CaseSection({ id, title, children }) {
  return (
    <section id={`case-${id}`} aria-labelledby={`case-${id}-heading`} className="mt-12 border-t border-line pt-10 first:mt-0 first:border-t-0 first:pt-0">
      <h2 id={`case-${id}-heading`} className="mb-4 text-2xl font-bold leading-tight">{title}</h2>
      {children}
    </section>
  );
}
