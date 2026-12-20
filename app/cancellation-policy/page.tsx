import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cancellation Policy | A Creative School of Music",
  description: "How to cancel or move a music lesson.",
};

export default function CancellationPolicyPage() {
  return (
    <div className="reactive-container">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          Cancellation Policy
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Simple and fair for everyone
        </p>
      </div>

      <div className="mb-16 grid md:grid-cols-2 gap-8">
        <div className="parchment p-6 rounded-xl border-4 border-green-600 text-center">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            ✅ 24 hours or more notice
          </h2>
          <p className="text-gray-700">
            If you cancel at least 24 hours before your lesson, you won&apos;t
            be charged.
          </p>
        </div>
        <div className="parchment p-6 rounded-xl border-4 border-green-600 text-center">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            ⏰ Less than 24 hours notice
          </h2>
          <p className="text-gray-700">
            Cancellations with less than 24 hours&apos; notice, and missed
            lessons, are charged at the full lesson price.
          </p>
        </div>
      </div>

      <div className="parchment mb-16 p-8 rounded-xl border-[6px] border-green-600 text-center">
        <p className="text-gray-700 text-lg mb-3">
          Your lesson time is reserved just for you, and a late cancellation is
          hard to fill.
        </p>
        <p className="text-gray-700 text-lg mb-3">
          24 hours&apos; notice is fine, but please keep in mind that teaching
          is how I make my living. Lots of students are asking me for lessons,
          and the earlier you let me know you can&apos;t make it, the easier it
          is for me to offer that slot to someone else.
        </p>
        <p className="text-gray-700 text-lg">
          So please always tell me <strong>as soon as you can</strong>. Thank
          you for understanding!
        </p>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-green-600 text-white p-8 rounded-lg">
        <h2 className="text-3xl md:text-4xl font-special mb-4">
          Need to Cancel or Have a Question?
        </h2>
        <p className="text-xl mb-6">Let me know as early as you can</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/contact"
            className="inline-block bg-yellow-400 text-green-800 px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors"
          >
            Contact Me
          </a>
          <a
            href="/lessons/faq"
            className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors"
          >
            Read the FAQ
          </a>
          <Link
            href="/"
            className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
