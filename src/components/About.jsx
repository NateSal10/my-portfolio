import StringBed from './StringBed';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-14 md:py-16">
      <div className="page grid items-center gap-x-16 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <div className="max-w-[36rem]">
          <h2 id="about-heading" className="section-title">Off the clock</h2>
          <div className="mt-6 space-y-4">
            <p>
              I worked at Mill Creek Tennis Club and Avanti Sports from 2019 to 2025, and strung more than 1,500 rackets along the way.
              This year I’m the racket stringer for the UW men’s tennis team.
            </p>
            <p>
              I still play, with friends and in my local USTA league. When I’m not on a court I’m usually in the kitchen, trying a new recipe.
            </p>
            <p>
              In security I like the part where it meets automation. If a rule or a script can take repetitive work off a team, that’s what
              I want to be building.
            </p>
          </div>
        </div>
        <StringBed />
      </div>
    </section>
  );
}
