import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Michael | A Creative School of Music",
  description:
    "Pianist, keyboardist, singer, choir director and music teacher in Plymouth.",
};

export default function AboutPage() {
  return (
    <div className="reactive-container">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          About Michael
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Musician, performer and teacher
        </p>
      </div>

      {/* Story: text with photos floated in */}
      <article className="parchment mb-16 max-w-4xl mx-auto p-6 md:p-10 rounded-xl border-[6px] border-green-600 text-lg text-gray-700 leading-relaxed flow-root">
        <Image
          src="/images/michael-piano.jpg"
          alt="Michael Klein at the piano"
          width={900}
          height={1200}
          className="w-full sm:w-72 sm:float-right sm:ml-8 mb-6 aspect-[3/4] object-cover object-[50%_70%] rounded-lg border-2 border-green-200"
          priority
        />
        <p className="mb-5">
          Hi, I&apos;m Michael, a musician and music teacher. I&apos;ve been
          learning music since I was five, and I started teaching early in
          life as well. When I was ten, I helped out in the primary school
          where my mum was a music teacher, and I was already earning money
          teaching other children before I left school.
        </p>
        <p className="mb-5">
          Curious about how learning works, I studied it and earned a PhD in
          the neuroscience of learning. Eager to apply that knowledge in my
          favourite field, I became a full-time professional music teacher in
          2016.
        </p>
        <p className="mb-5">
          I&apos;ve also spent a lot of time on stage. I&apos;ve played keys
          and piano in various bands gigging around the South West of the UK,
          such as Anairda and the Anarkistas and Ukulele Vagabond.
        </p>

        <Image
          src="/images/michael-singing.jpg"
          alt="Michael Klein singing"
          width={398}
          height={398}
          className="w-full sm:w-64 sm:float-left sm:mr-8 mb-6 mt-2 aspect-square object-cover rounded-lg border-2 border-green-200"
        />
        <p className="mb-5">
          I&apos;ve also played piano and sung in various jazz trios,
          including Klein, Scott and Fugeman, and I perform as a solo artist.
        </p>
        <p className="mb-5">
          I&apos;ve directed two choirs as well: Freedom in the Groove, a
          creative improvisation choir, and Music of the Night, a musical
          theatre choir.
        </p>
        <p>
          These days I&apos;m focusing on teaching and family life, and I look
          forward to making music with you.
        </p>
      </article>

      {/* Call to Action */}
      <div className="text-center bg-green-600 text-white p-8 rounded-lg">
        <h2 className="text-3xl md:text-4xl font-special mb-4">
          Let&apos;s Make Music Together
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
            href="/reviews"
            className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors"
          >
            What people say about Michael&apos;s lessons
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
