import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <div className="reactive-container">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          Contact
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
          Send me a message and I’ll get back to you.
        </p>
      </div>

      <div className="mb-8 bg-gradient-to-r from-green-50 to-yellow-50 p-8 rounded-lg border-2 border-green-200 text-center">
        <h2 className="text-2xl md:text-3xl font-special text-green-700 mb-4">
          Ready to book your first lesson?
        </h2>
        <p className="text-gray-700">
          Send a message using the form below and I’ll reply with availability
          and next steps.
        </p>
      </div>

      <div className="mb-16">
        <div className="bg-yellow-50 p-6 md:p-8 rounded-lg border-2 border-green-200">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}


