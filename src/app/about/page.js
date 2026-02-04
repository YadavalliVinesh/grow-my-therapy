export default function About() {
  return (
    <main className="bg-[#FBF4ED] text-[#243019]">

      {/* HERO */}
      <section className="py-32 border-b border-black/10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold mb-6">
            Meet Dr. Maya Reynolds, PsyD
          </h1>
          <p className="text-lg text-[#5F6B60] max-w-2xl mx-auto">
            Licensed Clinical Psychologist · Santa Monica, California
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          
          <img
            src="/maya-reynolds.png"
            alt="Dr. Maya Reynolds"
            className="w-80 h-80 rounded-full object-cover shadow-lg mx-auto"
          />

          <div>
            <p className="text-lg leading-relaxed mb-6 text-[#3B4632]">
              I’m a licensed clinical psychologist based in Santa Monica, California,
              offering therapy for adults who feel overwhelmed by anxiety, stress,
              or the lingering effects of past experiences.
            </p>

            <p className="text-[#5F6B60] leading-relaxed">
              Many of the people I work with are thoughtful, high-achieving,
              and self-aware — yet internally feel exhausted, stuck in overthinking,
              or emotionally on edge.
            </p>
          </div>
        </div>
      </section>

      {/* WHO I WORK WITH */}
      <section className="py-32 bg-[#F3EADF]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-16 text-center">
            Who I Work With
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Chronic anxiety and constant worry",
              "Feeling functional on the outside, overwhelmed inside",
              "Sleep difficulties and ongoing tension",
            ].map((item) => (
              <div
                key={item}
                className="bg-[#FBF4ED] border border-[#243019]/20 p-8 rounded-2xl"
              >
                <p className="text-[#3B4632] leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THERAPEUTIC APPROACH */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-8">
            My Therapeutic Approach
          </h2>

          <p className="text-[#5F6B60] leading-relaxed mb-6">
            My approach is warm, collaborative, and grounded.
            Sessions are structured enough to feel supportive,
            while still leaving space for reflection and depth.
          </p>

          <p className="text-[#5F6B60] leading-relaxed">
            I integrate evidence-based methods including CBT, EMDR,
            mindfulness-based practices, and body-oriented techniques
            to address both emotional and physiological experiences.
          </p>
        </div>
      </section>

      {/* TRAUMA & BURNOUT */}
      <section className="py-32 bg-[#F6EFE9]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          
          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Trauma, Burnout & High Internal Pressure
            </h2>

            <p className="text-[#5F6B60] leading-relaxed mb-6">
              Trauma-informed care is a central part of my work.
              I support adults navigating both single-incident trauma
              and long-standing patterns shaped by early experiences,
              relationships, or chronic stress.
            </p>

            <p className="text-[#5F6B60] leading-relaxed">
              I also work closely with professionals experiencing burnout,
              perfectionism, and constant internal pressure — helping clients
              slow down, reconnect with themselves, and build sustainable ways
              of living and working.
            </p>
          </div>

          <div className="bg-[#FBF4ED] p-10 rounded-3xl shadow-sm">
            <p className="italic text-[#3B4632] leading-relaxed">
              “Therapy can become a place to pause, understand what’s happening
              beneath the surface, and begin moving forward with clarity.”
            </p>
          </div>
        </div>
      </section>

      {/* IN-PERSON & TELEHEALTH */}
      <section className="py-32 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-6">
            In-Person & Telehealth Sessions
          </h2>

          <p className="text-[#5F6B60] leading-relaxed mb-10">
            I offer in-person therapy from my Santa Monica office,
            as well as secure telehealth sessions for clients across California.
            The office is designed to feel calm, private, and grounding.
          </p>

          <a
            href="/contact"
            className="inline-block px-10 py-4 rounded-full bg-[#C47A59] text-white font-medium hover:bg-[#B36B4C] transition"
          >
            See if we’re a good fit →
          </a>
        </div>
      </section>

    </main>
  );
}
