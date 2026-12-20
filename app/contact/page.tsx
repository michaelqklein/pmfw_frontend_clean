import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | A Creative School of Music",
  description:
    "Get in touch to book piano, singing, guitar or music theory lessons with Michael Q. Klein, online or in Plymouth.",
};

export default function ContactPage() {
  return (
    <div>
      <div
        className="reactive-container relative"
        style={{ maxWidth: "48rem" }}
      >
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
            Contact
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Send me a message and I’ll get back to you.
          </p>
        </div>

        <div className="parchment mb-8 p-8 rounded-xl border-[6px] border-green-600 text-center">
          <h2 className="text-2xl md:text-3xl font-special text-green-700 mb-4">
            Any questions? Or want to book a lesson?
          </h2>
          <p className="text-gray-700">
            Send me a message using the form below. I&apos;ll answer your
            questions, or reply with my availability and next steps.
          </p>
        </div>

        <div className="mb-16">
          <div className="parchment p-6 md:p-8 rounded-xl border-[6px] border-green-600">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
