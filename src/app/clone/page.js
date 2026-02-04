<h1 style={{ color: "red", fontSize: "40px" }}>CLONE VERSION</h1>
export default function ClonePage() {
  return (
    <main className="bg-white text-gray-900">

      {/* Hero */}
      <section className="py-32 text-center">
        <h1 className="text-5xl font-semibold mb-6">
          Therapy for Modern Life
        </h1>
        <p className="max-w-xl mx-auto text-gray-600">
          Supporting your mental health journey with clarity and care.
        </p>
      </section>

      {/* Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-6">
          <div className="bg-white p-8 border">Service One</div>
          <div className="bg-white p-8 border">Service Two</div>
          <div className="bg-white p-8 border">Service Three</div>
        </div>
      </section>

      {/* About */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-semibold mb-4">About the Therapist</h2>
          <p className="text-gray-600">
            This section mirrors the structure of the original template.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900 text-white text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Start Your Therapy Journey
        </h2>
      </section>

    </main>
  );
}
