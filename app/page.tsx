import Image from "next/image";
import { Kalam } from "next/font/google";

// Handwritten font for my name in the page title.
const handwritten = Kalam({ subsets: ["latin"], weight: "700" });

export default function Home() {
  return (
    <div className="reactive-container">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          <span
            className={`${handwritten.className} block text-3xl md:text-5xl text-gray-800 dark:text-gray-100 mb-2 -rotate-2`}
          >
            Michael Q. Klein&apos;s
          </span>
          Creative School of Music
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Unlock your musical potential with personalized instruction that goes
          beyond traditional music education
        </p>
      </div>

      {/* What I Teach Section */}
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-8 text-center">
          What I Teach
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="parchment p-6 rounded-xl border-4 border-green-600">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              <a
                href="/piano-teacher"
                className="inline-block transition-transform duration-200 hover:scale-105"
              >
                🎹 Piano
              </a>
            </h3>
            <p className="text-gray-700">
              From classical technique to jazz improvisation, learn to express
              yourself through the piano with a focus on creativity and musical
              understanding.
            </p>
          </div>
          <div className="parchment p-6 rounded-xl border-4 border-green-600">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              🎤 Vocals
            </h3>
            <p className="text-gray-700">
              Develop your singing voice through proper technique, ear training,
              and learning to connect emotionally with your music.
            </p>
          </div>
          <div className="parchment p-6 rounded-xl border-4 border-green-600">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              🎸 Guitar
            </h3>
            <p className="text-gray-700">
              Learn classical, acoustic and electric guitar with emphasis on
              creativity and musical understanding.
            </p>
          </div>
          <div className="parchment p-6 rounded-xl border-4 border-green-600">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              ✍️ Songwriting
            </h3>
            <p className="text-gray-700">
              Learn to craft compelling melodies, lyrics, and arrangements that
              capture your personal experiences and emotions.
            </p>
          </div>
          <div className="parchment p-6 rounded-xl border-4 border-green-600">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              🎼 Composing
            </h3>
            <p className="text-gray-700">
              Create original music from scratch, learning to develop musical
              ideas and structure them into complete compositions.
            </p>
          </div>
          <div className="parchment p-6 rounded-xl border-4 border-green-600">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              🎵 Music Theory
            </h3>
            <p className="text-gray-700">
              Understand the language of music through practical application,
              helping you make informed creative decisions.
            </p>
            <p className="text-gray-700 mt-3">
              <a
                href="/grade-5-theory"
                className="text-green-700 font-bold underline hover:text-green-900"
              >
                ABRSM Grade 5 Theory →
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Meet Your Teacher */}
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-8 text-center">
          Meet Your Teacher
        </h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          <Image
            src="/images/michael-piano.jpg"
            alt="Michael Klein at the piano"
            width={900}
            height={1200}
            className="w-full max-w-[400px] aspect-square object-cover object-[50%_60%] rounded-lg border-2 border-green-200"
          />
          <Image
            src="/images/michael-singing.jpg"
            alt="Michael Klein singing"
            width={398}
            height={398}
            className="w-full max-w-[398px] aspect-square object-cover rounded-lg border-2 border-green-200"
          />
        </div>
        <p className="text-xl text-green-600 text-center mt-6">
          Hi, I&apos;m Michael. I look forward to making music with you!
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <a
            href="/reviews"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-bold text-lg hover:bg-green-500 transition-colors"
          >
            What people say about Michael&apos;s lessons →
          </a>
          <a
            href="/about"
            className="inline-block border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg font-bold text-lg hover:bg-green-600 hover:text-white transition-colors"
          >
            What Michael says about Michael 😉 →
          </a>
        </div>
      </div>

      {/* Lesson Formats */}
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-8 text-center">
          Lesson Formats
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="parchment p-8 rounded-xl border-[6px] border-green-600 text-center">
            <h3 className="text-3xl font-special text-green-700 mb-4">
              🏠 In-Person Lessons
            </h3>
            <p className="text-gray-700 mb-6 text-lg">
              Traditional face-to-face instruction in a comfortable, inspiring
              environment in Plymouth UK, close to the city centre. Ideal for
              hands-on learning and immediate feedback.
            </p>
            <ul className="text-left text-gray-700 space-y-2">
              <li>• Direct physical guidance</li>
              <li>• Access to quality instruments</li>
              <li>• Immediate hands-on correction</li>
              <li>• Personal connection and rapport</li>
            </ul>
          </div>
          <div className="parchment p-8 rounded-xl border-[6px] border-green-600 text-center">
            <h3 className="text-3xl font-special text-green-700 mb-4">
              🌐 Online Lessons
            </h3>
            <p className="text-gray-700 mb-6 text-lg">
              Convenient virtual lessons from anywhere in the world using video
              conferencing technology. Perfect for busy schedules and remote
              learning.
            </p>
            <ul className="text-left text-gray-700 space-y-2">
              <li>• High-quality video and audio</li>
              <li>• Screen sharing for music notation</li>
              <li>• Flexible scheduling</li>
              <li>• Recorded sessions for review</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-8 text-center">
          Investment in Your Musical Journey
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="parchment p-6 rounded-xl border-4 border-green-600 text-center">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              30-Minute Lesson
            </h3>
            <p className="text-4xl font-bold text-green-600 mb-2">£18</p>
            <p className="text-xs text-gray-500 mb-2">($22.9 / €21.0)</p>
            <p className="text-gray-700 mb-4">
              Ideal for children or regular lessons on a lower budget
            </p>
          </div>
          <div className="parchment p-6 rounded-xl border-4 border-green-600 text-center transform scale-105">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              45-Minute Lesson
            </h3>
            <p className="text-4xl font-bold text-green-600 mb-2">£26</p>
            <p className="text-xs text-gray-500 mb-2">($33.1 / €30.3)</p>
            <p className="text-gray-700 mb-4">
              Most popular option for comprehensive learning
            </p>
          </div>
          <div className="parchment p-6 rounded-xl border-4 border-green-600 text-center">
            <h3 className="text-2xl font-special text-green-700 mb-4">
              1-Hour Lesson
            </h3>
            <p className="text-4xl font-bold text-green-600 mb-2">£34</p>
            <p className="text-xs text-gray-500 mb-2">($43.3 / €39.6)</p>
            <p className="text-gray-700 mb-4">
              Intensive sessions for serious students. Recommended for singing
              lessons.
            </p>
          </div>
        </div>
      </div>

      {/* Teaching Philosophy */}
      <div className="parchment mb-16 p-8 rounded-xl border-[6px] border-green-600">
        <h2 className="text-3xl md:text-4xl font-special text-green-600 mb-6 text-center">
          My Teaching Philosophy
        </h2>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-gray-700 mb-6">
            I believe music education should be about more than just reading
            notes on a page. My approach focuses on developing your musical
            intuition, creativity, and ability to express yourself through
            sound.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Whether you're a complete beginner or an experienced musician
            looking to expand your skills, I'll help you develop a deep
            understanding of music that goes beyond traditional methods.
          </p>
          <p className="text-lg text-gray-700">
            My goal is to help you find your unique musical voice and give you
            the tools to bring your musical ideas to life.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-green-600 text-white p-8 rounded-lg">
        <h2 className="text-3xl md:text-4xl font-special mb-4">
          Any questions? Or ready to book?
        </h2>
        <p className="text-xl mb-6">
          Have a look at the FAQ, or get in touch and I&apos;ll get back to you.
        </p>
        <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-4">
          <a
            href="/lessons/faq"
            className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors"
          >
            FAQ
          </a>
          <a
            href="/contact"
            className="inline-block bg-yellow-400 text-green-800 px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors"
          >
            Book a lesson
          </a>
        </div>
      </div>
    </div>
  );
}
