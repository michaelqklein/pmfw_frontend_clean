import type { Metadata } from "next";
import Link from "next/link";

const PAGE_URL = "https://michaelqklein.com/grade-5-theory";

export const metadata: Metadata = {
  title: "ABRSM Grade 5 Music Theory Lessons | Online & Plymouth",
  description:
    "ABRSM Grade 5 Music Theory tutor for children and adults, online or in Plymouth. Regular lessons plus my own interactive training tools, with unlimited practice exams included.",
  alternates: { canonical: "/grade-5-theory" },
  openGraph: {
    title: "ABRSM Grade 5 Music Theory Lessons | Michael Q. Klein",
    description:
      "Regular sessions with me, and interactive tools when you train, with free access to unlimited practice exams included.",
    url: PAGE_URL,
    type: "website",
    locale: "en_GB",
    siteName: "Michael Q. Klein's Creative School of Music",
  },
  twitter: {
    card: "summary",
    title: "ABRSM Grade 5 Music Theory Lessons | Michael Q. Klein",
    description:
      "Regular sessions with me, and interactive tools when you train, with free access to unlimited practice exams included.",
  },
};

// Structured data so search engines understand what this page offers.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "ABRSM Grade 5 Music Theory lessons",
  serviceType: "Music theory tuition",
  url: PAGE_URL,
  description:
    "ABRSM Grade 5 Music Theory lessons online or in person in Plymouth, with interactive training tools and unlimited practice exams included.",
  provider: {
    "@type": "LocalBusiness",
    name: "Michael Q. Klein's Creative School of Music",
    url: "https://michaelqklein.com",
    priceRange: "£18–£34",
    founder: { "@type": "Person", name: "Michael Q. Klein" },
  },
  areaServed: [
    { "@type": "City", name: "Plymouth" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: "https://michaelqklein.com/contact",
  },
};

const cardClass = "parchment p-6 rounded-xl border-4 border-green-600";

export default function Grade5TheoryPage() {
  return (
    <div className="reactive-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          ABRSM Grade 5 Music Theory Lessons
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Grade 5 theory lessons online or in Plymouth, backed by
          state-of-the-art training tools
        </p>
        {/* Quick contact for visitors in a hurry */}
        <div className="parchment mt-8 inline-flex flex-col sm:flex-row items-center gap-4 border-4 border-green-600 rounded-xl px-6 py-4">
          <p className="text-lg font-bold text-gray-700">
            Looking for an ABRSM Grade 5 theory specialist?
          </p>
          <Link
            href="/contact"
            className="inline-block whitespace-nowrap bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-500 transition-colors"
          >
            Contact me here
          </Link>
        </div>
      </div>

      {/* Intro */}
      <div className="parchment mb-16 max-w-4xl mx-auto p-8 rounded-xl border-[6px] border-green-600 text-lg text-gray-700 leading-relaxed">
        <p className="mb-4">
          All my life I have been fascinated by music theory. I connected to it
          very naturally and experienced it as a powerful basis of creative
          expression, rather than a dry subject one has to put up with. When I
          prepared for my own Grade 5 theory exam, it took me a couple of
          hours and I got myself a distinction.
        </p>
        <p className="mb-4">
          However, I still understand how music theory is hard for some
          students, in particular kids. Often theory is not connected to the
          pieces they play, there is no encouragement to use it in
          improvisation and composition, and it feels dry and more like a
          chore.
        </p>
        <p className="mb-4">
          Let me help you pass this exam. Tell me where you stand (or let me
          find out). If you give me the time, I can integrate music theory into
          a fun experience with your instrument, or I can get you through the
          exam with the most minimal effort.
        </p>
        <p>
          Over the years, I have developed online training tools that prepare
          you optimally for the online Grade 5 theory exam and allow you to
          train at home starting from any level.{" "}
          <Link
            href="/contact"
            className="text-green-700 font-bold underline hover:text-green-900"
          >
            Contact me
          </Link>{" "}
          and I&apos;ll give you a call.
        </p>
      </div>

      {/* How it works: the offer */}
      <div className="parchment mb-16 p-8 md:p-10 rounded-xl border-[6px] border-green-600">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-3 text-center">
          How My Grade 5 Theory Lessons Work
        </h2>
        <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto mb-8">
          Regular sessions with me, and interactive tools when you train, with
          free access to unlimited practice exams included.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="parchment border-4 border-green-600 rounded-xl p-6 text-gray-700">
            <p className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center text-xl font-special mb-3">1</p>
            <h3 className="text-xl font-bold text-green-700 mb-2">Regular lessons with me</h3>
            <p>
              Online or in person in Plymouth. Clear explanations, at your
              pace, connected to real music.
            </p>
          </div>
          <div className="parchment border-4 border-green-600 rounded-xl p-6 text-gray-700">
            <p className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center text-xl font-special mb-3">2</p>
            <h3 className="text-xl font-bold text-green-700 mb-2">
              Interactive tools I built
            </h3>
            <p>
              Train between lessons with a trainer for every part of the
              exam, and an explanation for every mistake.
            </p>
          </div>
          <div className="parchment border-4 border-green-600 rounded-xl p-6 text-gray-700">
            <p className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center text-xl font-special mb-3">3</p>
            <h3 className="text-xl font-bold text-green-700 mb-2">
              Unlimited practice exams, free
            </h3>
            <p>
              Included for my students: as many full mock exams as you like,
              marked out of 75, so you know when you&apos;re ready.
            </p>
          </div>
        </div>
      </div>

      {/* My tools */}
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-8 text-center">
          Grade 5 Theory Training Tools I Built
        </h2>
        <div className="max-w-4xl mx-auto text-lg text-gray-700 dark:text-gray-300 text-center mb-8">
          <p>
            Lessons are only part of the story. To help my students practise
            between lessons, I built my own online platform,{" "}
            <a
              href="https://playmusicfromwithin.com/abrsm-grade-5-theory-practice-exam"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 font-bold underline hover:text-green-400"
            >
              Play Music From Within
            </a>
            . A big part of it is made for Grade 5 theory:
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className={cardClass}>
            <h3 className="text-2xl font-special text-green-700 mb-4">
              📝 Practice Exams
            </h3>
            <p className="text-gray-700">
              Unlimited mock exams that follow the digital exam item by item,
              with fresh questions every time. Each one is marked out of 75
              with a pass, merit or distinction grade.
            </p>
          </div>
          <div className={cardClass}>
            <h3 className="text-2xl font-special text-green-700 mb-4">
              🎯 A Trainer for Every Section
            </h3>
            <p className="text-gray-700">
              Every one of the 30 subsections of the paper has its own
              trainer, and every wrong answer is explained step by step.
            </p>
          </div>
          <div className={cardClass}>
            <h3 className="text-2xl font-special text-green-700 mb-4">
              🧱 Step-by-Step Skill Builder
            </h3>
            <p className="text-gray-700">
              Visual, interactive lessons that build each skill one step at a
              time.
            </p>
          </div>
          <div className={cardClass}>
            <h3 className="text-2xl font-special text-green-700 mb-4">
              📈 Progress You Can See
            </h3>
            <p className="text-gray-700">
              Your marks are tracked section by section, so you, your parents
              and I can see exactly what to practise next, and when
              you&apos;re ready.
            </p>
          </div>
        </div>
      </div>

      {/* Lessons */}
      <div className="mb-16 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-4">
          Lessons
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Grade 5 theory lessons are available online or in person in
          Plymouth, for children and adults. See{" "}
          <Link href="/" className="text-green-500 font-bold underline hover:text-green-400">
            lesson prices
          </Link>{" "}
          or read the{" "}
          <Link
            href="/lessons/faq"
            className="text-green-500 font-bold underline hover:text-green-400"
          >
            FAQ
          </Link>
          .
        </p>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-green-600 text-white p-8 rounded-lg">
        <h2 className="text-3xl md:text-4xl font-special mb-4">
          Ready to Start Grade 5 Theory?
        </h2>
        <p className="text-xl mb-6">
          Get in touch and we&apos;ll plan your route to the exam
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/contact"
            className="inline-block bg-yellow-400 text-green-800 px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors"
          >
            Get Started
          </a>
          <Link
            href="/reviews"
            className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors"
          >
            Reviews
          </Link>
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
