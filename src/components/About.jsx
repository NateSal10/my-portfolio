import StringBed from './StringBed';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-wash py-16 md:py-20">
      <div className="page grid items-center gap-x-16 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <div className="max-w-[36rem]">
          <h2 id="about-heading" className="section-title">Off the clock</h2>
          <div className="mt-6 space-y-4">
            <p>
              Tennis has been around for most of my working life. I started at the front desk of Mill Creek Tennis Club in 2019 and ended up
              looking after its IT and rebuilding its website. Later I strung rackets at Avanti Sports: more than 1,500 of them.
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
