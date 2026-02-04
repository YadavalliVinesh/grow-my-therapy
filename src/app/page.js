export default function Home() {
  return (
    <main className="bg-[#FBF4ED] text-[#2F3E2B]">

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT */}
          <div>

            {/* Eyebrow */}
            <p className="text-[12px] uppercase tracking-[0.25em] text-[#6B775F] mb-6">
              Therapy for adults · Santa Monica, CA
            </p>

            {/* Headline */}
            <h1 className="max-w-xl text-[42px] md:text-[52px] xl:text-[60px]
              font-semibold leading-[1.1] mb-8">
              You don’t have to do<br />this alone.
            </h1>

            {/* Supporting copy */}
            <div className="max-w-lg space-y-5 text-[17px] leading-[1.7] text-[#5F6B60]">
              <p>
                When anxiety, trauma, or burnout quietly take over,
                even daily life can feel heavy and exhausting.
              </p>
              <p>
                Therapy offers a grounded, supportive space to slow down,
                reconnect with yourself, and begin healing at your own pace.
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-14 flex flex-wrap gap-6">
              <a
                href="/about"
                className="px-10 py-4 rounded-full
                bg-[#2C3A2E] text-white text-sm font-medium
                shadow-sm hover:bg-[#1F2A22] transition"
              >
                Meet Dr. Reynolds
              </a>

              <a
                href="/services"
                className="px-10 py-4 rounded-full
                 bg-[#2C3A2E] text-white text-sm font-medium
                shadow-sm hover:bg-[#1F2A22] transition"
              >
                View Services
              </a>
            </div>

            

            {/* Trust indicators */}
            <div className="mt-16 grid grid-cols-2 gap-x-12 gap-y-5
              text-[13px] text-[#6B775F]">
              <span>Evidence-based care</span>
              <span>Trauma-informed approach</span>
              <span>In-person & telehealth</span>
              <span>California licensed</span>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-64 h-64
              bg-[#E6EBD9] rounded-full blur-3xl opacity-70" />

            <img
              src="therapy.jpg"
              alt="Therapy session"
              className="relative z-10 w-full h-[520px]
              object-cover rounded-[2.5rem] shadow-lg"
            />
          </div>

        </div>
      </section>
{/* OFFICE & TELEHEALTH */}
<section className="bg-[#FBF4ED] py-32 border-t border-black/10">
  <div className="max-w-6xl mx-auto px-6">

    {/* Header */}
    <div className="max-w-3xl mb-20">
      <p className="text-sm uppercase tracking-widest text-[#6B775F] mb-4">
        In-Person & Telehealth
      </p>

      <h2 className="text-3xl md:text-4xl font-semibold text-[#2F3E2B] mb-6">
        A calm, private space to feel at ease.
      </h2>

      <p className="text-[#5F6B55] text-lg leading-relaxed">
        I offer both in-person therapy from my Santa Monica office and secure
        telehealth sessions for clients throughout California. Each option is
        designed to feel supportive, grounded, and accessible.
      </p>
    </div>

    {/* Content Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

      {/* Text */}
      <div className="space-y-6 text-[#5F6B55] leading-relaxed text-lg">
        <p>
          My office is a quiet, private space with natural light and a comfortable,
          uncluttered environment. Clients often share that the space itself helps
          them slow down and feel more settled as soon as they arrive.
        </p>

        <p>
          Telehealth sessions are available for adults located in California and
          offer the same thoughtful, collaborative care — from the comfort of
          your own home.
        </p>

        <ul className="space-y-3 text-base">
          <li>• Santa Monica, CA office</li>
          <li>• Secure, HIPAA-compliant telehealth</li>
          <li>• California licensed psychologist</li>
        </ul>
      </div>

      {/* Images */}
      <div className="grid grid-cols-2 gap-6">
        <img
          src="/office1.jpeg"
          alt="Therapy office interior"
          className="rounded-2xl object-cover h-60 w-full"
        />
        <img
          src="/office2.jpeg"
          alt="Comfortable counseling space"
          className="rounded-2xl object-cover h-60 w-full"
        />
      </div>

    </div>
  </div>
</section>

{/* FINAL CTA */}
<section className="bg-[#2F3E2B] py-32 text-center text-[#FBF4ED]">
  <div className="max-w-3xl mx-auto px-6">

    <h2 className="text-3xl md:text-4xl font-semibold mb-6 leading-tight">
      See if therapy feels like a good fit.
    </h2>

    <p className="text-lg text-[#E6E0D8] leading-relaxed mb-10">
      Starting therapy can feel like a big step. A free consultation offers
      space to ask questions, share what you’re looking for, and see if working
      together feels right.
    </p>

    <a
      href="/contact"
      className="inline-flex items-center justify-center px-10 py-4 bg-[#C47A59]
      text-white rounded-full font-medium text-lg hover:bg-[#B36B4C]
      transition shadow-md"
    >
      Schedule a Free Consultation
    </a>

  </div>
</section>

    </main>
  );
}
