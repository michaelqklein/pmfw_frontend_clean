import type { Metadata } from "next";
import Link from "next/link";
import {
  GOOGLE_LISTING_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  reviews,
} from "@/data/reviews";

export const metadata: Metadata = {
  title: "Reviews | A Creative School of Music",
  description: "What students and parents say about lessons with Michael.",
};

function Stars({ rating, size = "text-xl" }: { rating: number; size?: string }) {
  return (
    <span className={`${size} text-yellow-500`} aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(Math.round(rating))}
      <span className="text-gray-300">{"★".repeat(5 - Math.round(rating))}</span>
    </span>
  );
}

export default function ReviewsPage() {
  return (
    <div className="reactive-container">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          Reviews
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          What my students and their parents say
        </p>
      </div>

      {/* Overall rating */}
      <div className="parchment mb-12 p-8 rounded-xl border-[6px] border-green-600 text-center">
        <p className="text-5xl font-special text-green-700 mb-2">
          {GOOGLE_RATING.toFixed(1)}
        </p>
        <Stars rating={GOOGLE_RATING} size="text-3xl" />
        <p className="text-gray-700 mt-2">
          from {GOOGLE_REVIEW_COUNT} Google reviews
        </p>
      </div>

      {/* Reviews */}
      <div className="mb-12 grid md:grid-cols-2 gap-8">
        {reviews.map((r) => (
          <div
            key={r.text.slice(0, 40)}
            className="parchment p-6 rounded-xl border-4 border-green-600 flex flex-col"
          >
            <Stars rating={r.rating} />
            <p className="text-gray-700 mt-3 mb-4 whitespace-pre-line flex-1">
              “{r.text}”
            </p>
            {r.name && <p className="font-bold text-green-700">{r.name}</p>}
          </div>
        ))}
      </div>

      <div className="mb-16 text-center">
        <a
          href={GOOGLE_LISTING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-500 transition-colors"
        >
          Read all reviews on Google
        </a>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-green-600 text-white p-8 rounded-lg">
        <h2 className="text-3xl md:text-4xl font-special mb-4">
          Ready to Start?
        </h2>
        <p className="text-xl mb-6">Get in touch to book your first lesson</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/contact"
            className="inline-block bg-yellow-400 text-green-800 px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors"
          >
            Get Started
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
