export default function ContactPage() {
  return (
    <div className="reactive-container">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          Contact
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
          Contact information is coming soon.
        </p>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-yellow-50 p-8 rounded-lg border-2 border-green-200 text-center">
        <h2 className="text-2xl md:text-3xl font-special text-green-700 mb-4">
          Ready to book your first lesson?
        </h2>
        <p className="text-gray-700">
          I’m currently polishing this page — check back shortly for email,
          location, and booking details.
        </p>
      </div>
    </div>
  );
}


