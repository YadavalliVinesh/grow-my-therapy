export default function Services() {
  const services = [
    {
      title: "Anxiety Therapy",
      text:
        "Support for managing anxiety, overthinking, and chronic stress. Therapy focuses on helping you feel calmer, more grounded, and better able to navigate daily life.",
      img: "anxiety.jpg",
    },
    {
      title: "Trauma-Informed Therapy",
      text:
        "Gentle, evidence-based therapy to help you process trauma safely while restoring a sense of stability, trust, and emotional balance.",
      img: "trauma.jpeg",
    },
    {
      title: "Burnout & Perfectionism",
      text:
        "For high-achieving adults feeling overwhelmed, exhausted, or stuck in cycles of pressure and self-criticism.",
      img: "burn.jpeg",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FBF4ED] py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-widest text-[#6B775F] mb-4">
            Therapy Services
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold text-[#2F3E2B]">
            How I Can Support You
          </h1>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {services.map((service) => (
            <div
              key={service.title}
              className="
                relative bg-[#EFE8DE] border border-[#D8D0C6]
                rounded-xl px-8 pt-16 pb-12
                transition-all duration-300
                hover:-translate-y-2 hover:shadow-xl
              "
            >
              {/* Image */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <img
                  src={service.img}
                  alt={service.title}
                  className="
                    w-32 h-32 rounded-full object-cover
                    shadow-lg border border-[#E2DACF]
                  "
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-[#2F3E2B] text-center mt-20 mb-4">
                {service.title}
              </h3>

              <p className="text-[#5F6B55] text-sm leading-relaxed text-center">
                {service.text}
              </p>

              {/* Micro CTA */}
              <div className="mt-8 text-center">
                <a
                  href="/contact"
                  className="
                    text-sm font-medium text-[#2F3E2B]
                    underline underline-offset-4
                    hover:text-[#1F2A1B]
                  "
                >
                  Learn more →
                </a>
              </div>
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <p className="text-[#5F6B55] mb-6">
            Not sure which type of therapy is right for you?
          </p>
          <a
            href="/contact"
            className="
              inline-block px-10 py-4 rounded-full
              bg-[#2F3E2B] text-white font-medium
              hover:bg-[#243019] transition
            "
          >
            Schedule a Free Consultation
          </a>
        </div>

      </div>
      {/* ABOUT PREVIEW */}
<section className="bg-[#FBF4ED] py-32 border-t border-black/10">
  <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

    {/* Image */}
    <div className="flex justify-center md:justify-start">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-[#E6DED3] blur-2xl opacity-60"></div>
        <img
          src="/maya-reynolds.png"
          alt="Dr. Maya Reynolds, PsyD"
          className="
            relative w-72 h-72 md:w-80 md:h-80
            rounded-full object-cover
            shadow-xl border border-[#E2DACF]
          "
        />
      </div>
    </div>

    {/* Text */}
    <div>
      <p className="text-sm uppercase tracking-widest text-[#6B775F] mb-4">
        Meet Your Therapist
      </p>

      <h2 className="text-3xl md:text-4xl font-semibold text-[#2F3E2B] leading-tight mb-6">
        Dr. Maya Reynolds, PsyD
      </h2>

      <p className="text-[#5F6B55] leading-relaxed mb-5">
        I’m a licensed clinical psychologist based in Santa Monica, California,
        offering therapy for adults who feel overwhelmed by anxiety, stress,
        or the lingering effects of past experiences.
      </p>

      <p className="text-[#5F6B55] leading-relaxed mb-10">
        Many of the people I work with are thoughtful and high-achieving,
        yet internally exhausted — stuck in overthinking, tension, or
        constantly feeling “on edge.”
      </p>

      {/* CTA */}
      <a
        href="/about"
        className="
          inline-flex items-center gap-2
          px-8 py-3 rounded-full
          border border-[#2F3E2B]
          text-[#2F3E2B] font-medium
          hover:bg-[#2F3E2B] hover:text-white
          transition
        "
      >
        Learn more about my approach →
      </a>
    </div>

  </div>
</section>

{/* THERAPEUTIC APPROACH */}
<section className="bg-[#F6EFE8] py-32 border-t border-black/10">
  <div className="max-w-6xl mx-auto px-6">

    {/* Header */}
    <div className="max-w-3xl mb-20">
      <p className="text-sm uppercase tracking-widest text-[#6B775F] mb-4">
        My Therapeutic Approach
      </p>

      <h2 className="text-3xl md:text-4xl font-semibold text-[#2F3E2B] leading-tight mb-6">
        Grounded, collaborative, and thoughtfully paced.
      </h2>

      <p className="text-[#5F6B55] text-lg leading-relaxed">
        Therapy should feel supportive, not overwhelming.  
        My work balances structure with space — helping you understand
        what you’re experiencing while moving toward meaningful change.
      </p>
    </div>

    {/* Approach Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

      {/* Card 1 */}
      <div className="bg-[#FBF4ED] border border-[#E2DACF] rounded-2xl p-8">
        <h3 className="text-lg font-semibold text-[#2F3E2B] mb-4">
          Evidence-Based Care
        </h3>

        <p className="text-[#5F6B55] leading-relaxed">
          I integrate proven approaches such as Cognitive Behavioral Therapy (CBT),
          EMDR, and mindfulness-based practices to support both emotional insight
          and practical change.
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-[#FBF4ED] border border-[#E2DACF] rounded-2xl p-8">
        <h3 className="text-lg font-semibold text-[#2F3E2B] mb-4">
          Trauma-Informed & Nervous-System Aware
        </h3>

        <p className="text-[#5F6B55] leading-relaxed">
          Trauma work is approached gently and intentionally, with a focus on
          safety, regulation, and helping your body feel more at ease — not just
          during sessions, but in daily life.
        </p>
      </div>

      {/* Card 3 */}
      <div className="bg-[#FBF4ED] border border-[#E2DACF] rounded-2xl p-8">
        <h3 className="text-lg font-semibold text-[#2F3E2B] mb-4">
          Thoughtful, Collaborative Process
        </h3>

        <p className="text-[#5F6B55] leading-relaxed">
          Sessions are collaborative and paced to meet you where you are.
          We’ll work together to explore patterns, build resilience,
          and create sustainable ways of living and working.
        </p>
      </div>

    </div>
  </div>
</section>

{/* FAQ SECTION */}
<section className="bg-[#FBF4ED] py-32 border-t border-black/10">
  <div className="max-w-5xl mx-auto px-6">

    {/* Section Header */}
    <div className="text-center mb-16">
      <p className="text-sm tracking-widest uppercase text-[#6B775F] mb-4">
        Common Questions
      </p>
      <h2 className="text-3xl md:text-4xl font-semibold text-[#2F3E2B]">
        Frequently Asked Questions
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-[#5F6B60] leading-relaxed">
        Starting therapy often comes with questions. Here are some answers to help you feel more informed and at ease.
      </p>
    </div>

    {/* FAQ Items */}
    <div className="space-y-8">

      {/* Item */}
      <div className="border-b border-black/10 pb-6">
        <h3 className="text-xl font-medium text-[#2F3E2B] mb-3">
          Who do you work with?
        </h3>
        <p className="text-[#5F6B60] leading-relaxed">
          I work primarily with adults who feel overwhelmed by anxiety, chronic stress, trauma, or burnout.
          Many of my clients are thoughtful, high-achieving individuals who appear “fine” on the outside,
          but internally feel exhausted, tense, or stuck in overthinking.
        </p>
      </div>

      {/* Item */}
      <div className="border-b border-black/10 pb-6">
        <h3 className="text-xl font-medium text-[#2F3E2B] mb-3">
          What concerns do you specialize in?
        </h3>
        <p className="text-[#5F6B60] leading-relaxed">
          My work often focuses on anxiety, panic, trauma, and burnout. I also support clients dealing with
          perfectionism, high internal pressure, and the long-term impact of earlier life experiences
          that continue to affect their relationships or sense of safety.
        </p>
      </div>

      {/* Item */}
      <div className="border-b border-black/10 pb-6">
        <h3 className="text-xl font-medium text-[#2F3E2B] mb-3">
          What is your approach to therapy?
        </h3>
        <p className="text-[#5F6B60] leading-relaxed">
          My approach is warm, collaborative, and grounded. Sessions are structured enough to feel supportive,
          while still allowing space for reflection and depth. I integrate evidence-based methods such as
          Cognitive Behavioral Therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques.
        </p>
      </div>

      {/* Item */}
      <div className="border-b border-black/10 pb-6">
        <h3 className="text-xl font-medium text-[#2F3E2B] mb-3">
          Do you offer in-person or telehealth sessions?
        </h3>
        <p className="text-[#5F6B60] leading-relaxed">
          I offer both in-person therapy from my Santa Monica office and secure telehealth sessions
          for clients located in California. This allows flexibility while maintaining a consistent,
          supportive therapeutic experience.
        </p>
      </div>

      {/* Item */}
      <div className="border-b border-black/10 pb-6">
        <h3 className="text-xl font-medium text-[#2F3E2B] mb-3">
          What can I expect in the first session?
        </h3>
        <p className="text-[#5F6B60] leading-relaxed">
          The first session is a chance for us to get to know each other. We’ll discuss what’s bringing you
          to therapy, your goals, and any questions you may have. My priority is creating a safe, respectful
          space where you feel comfortable moving at your own pace.
        </p>
      </div>

      {/* Item */}
      <div>
        <h3 className="text-xl font-medium text-[#2F3E2B] mb-3">
          Are you licensed in California?
        </h3>
        <p className="text-[#5F6B60] leading-relaxed">
          Yes. I am a licensed clinical psychologist based in Santa Monica, California, and I work with
          clients throughout California via in-person and telehealth sessions.
        </p>
      </div>

    </div>
  </div>
</section>

{/* FINAL CTA */}
<section className="bg-[#2F3E2B] py-28 text-center text-[#FBF4ED]">
  <div className="max-w-3xl mx-auto px-6">

    <h2 className="text-3xl md:text-4xl font-semibold mb-6">
      Ready to begin therapy in Santa Monica?
    </h2>

    <p className="text-lg text-[#E7DED6] leading-relaxed mb-10">
      If you’re feeling overwhelmed, burned out, or stuck in anxiety,
      therapy can offer a supportive place to slow down and reconnect.
      I offer both in-person sessions in Santa Monica and secure telehealth
      across California.
    </p>

    <a
      href="#contact"
      className="inline-block px-10 py-4 bg-[#C47A59] text-white rounded-full font-medium
      hover:bg-[#B56D4F] transition shadow-lg"
    >
      Schedule a Free Consultation
    </a>

  </div>
  
  <footer className="bg-[#1F2A1C] py-10 text-center text-[#CFC7BF]">
  <p className="text-sm">
    © 2026 Dr. Maya Reynolds, PsyD · Santa Monica, California
  </p>
</footer>

</section>

    </main>
  );
}
