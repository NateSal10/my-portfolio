/** Page section: heading in a left rail on wide screens, content beside it. */
export default function Section({ id, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid gap-6 border-t border-line py-12 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12 md:py-16"
    >
      <h2 id={`${id}-heading`} className="text-2xl font-bold leading-tight md:sticky md:top-24 md:self-start">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
