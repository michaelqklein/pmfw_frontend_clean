import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | A Creative School of Music",
  description:
    "Who I teach, where lessons happen, prices, payment and cancellations.",
};

const linkClass = "text-green-700 font-bold underline hover:text-green-900";

export default function FaqPage() {
  return (
    <div className="reactive-container">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-special text-green-600 mb-6">
          Frequently Asked Questions
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Everything you need to know before your first lesson
        </p>
      </div>

      <div className="mb-16 space-y-6">
        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Where do lessons take place?
          </h2>
          <p className="text-gray-700">
            You can choose in-person lessons in St. Judes, Plymouth,{" "}
            <strong>PL4 8SP</strong>, close to the city centre, or online
            lessons by video call from anywhere in the world.
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            When do you teach?
          </h2>
          <p className="text-gray-700">
            I teach every <strong>weekday from 12:00 noon to 19:00</strong>. I
            don&apos;t teach at weekends (that&apos;s my family time), and I
            don&apos;t teach in the mornings (that&apos;s my own creative time).
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            How long are lessons and what do they cost?
          </h2>
          <p className="text-gray-700 mb-3">
            Lesson length is pretty much up to you. For children I recommend
            starting with 30 minutes. For grown-ups it depends on how much you
            want to pay: I can teach a lot more in 1 hour than in 30 minutes.
            However, be aware that your progress ultimately depends on how much
            you practise, not on how long your lesson is.
          </p>
          <p className="text-gray-700 mb-4">
            For singing I recommend 1 hour, since we normally spend about 30
            minutes on warm-ups and technique drills and 30 minutes on songs.
          </p>
          <ul className="text-gray-700 space-y-2">
            <li>
              • 30 minutes: <strong>£18</strong>
            </li>
            <li>
              • 45 minutes: <strong>£26</strong>
            </li>
            <li>
              • 1 hour: <strong>£34</strong>
            </li>
          </ul>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Are you DBS checked?
          </h2>
          <p className="text-gray-700">
            Yes. I have an <strong>Enhanced DBS check</strong>, because I also
            teach in schools.
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Who do you teach?
          </h2>
          <p className="text-gray-700 mb-3">
            Everyone is welcome, whether you&apos;re just starting out or coming
            back to music after years away.
          </p>
          <ul className="text-gray-700 space-y-2">
            <li>
              • <strong>Piano:</strong> any age from 4 to 100, any level
            </li>
            <li>
              • <strong>Singing:</strong> beginners and intermediate
            </li>
            <li>
              • <strong>Guitar:</strong> beginners and intermediate
            </li>
            <li>
              • <strong>Composition and improvisation:</strong> any level
            </li>
          </ul>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Do you teach children with special educational needs, or who are
            neurodivergent?
          </h2>
          <p className="text-gray-700">
            Yes. I have quite a bit of experience teaching autistic children,
            children with ADHD and children who are visually impaired. They are
            very welcome here.
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Do you teach at my home?
          </h2>
          <p className="text-gray-700">
            No. Or only if you pay me a lot of extra money 😉
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Do you teach in other languages besides English?
          </h2>
          <p className="text-gray-700">
            My lessons are normally in English. I&apos;m a native{" "}
            <strong>German</strong> speaker, so lessons in German work too. If
            your children aren&apos;t fluent in English, I&apos;m very happy to
            teach them music, since it doesn&apos;t need a lot of words 🙂
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            How do I pay?
          </h2>
          <p className="text-gray-700 mb-3">
            You can pay by <strong>bank transfer</strong> before or during the
            lesson, or in cash after the lesson.
          </p>
          <p className="text-gray-700">
            You can also pay for a block of lessons (how many is up to you). I
            keep a book where I write down how much you&apos;ve paid, and you
            sign for every lesson. I recommend this if you don&apos;t want the
            hassle of paying every time. It&apos;s not required, though.
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Is there a discount for booking 10 lessons in advance?
          </h2>
          <p className="text-gray-700">
            No. It&apos;s the same teaching effort for me.
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            What if I need to cancel?
          </h2>
          <p className="text-gray-700">
            No problem, just let me know at least 24 hours before your lesson.
            Lessons cancelled with less notice are charged at the full price.
            You can read the details in my{" "}
            <a href="/cancellation-policy" className={linkClass}>
              cancellation policy
            </a>
            .
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            How do I book?
          </h2>
          <p className="text-gray-700">
            Send me a message through the{" "}
            <a href="/contact" className={linkClass}>
              contact form
            </a>{" "}
            and I&apos;ll reply with my availability and next steps.
          </p>
        </div>

        <div className="parchment p-6 rounded-xl border-4 border-green-600">
          <h2 className="text-2xl font-special text-green-700 mb-4">
            Are you the best music teacher in Plymouth?
          </h2>
          <p className="text-gray-700 mb-3">Of course 😉</p>
          <p className="text-gray-700 mb-3">
            Well, to be honest, it depends. If you are an advanced classical
            pianist trying to get better, then probably I&apos;m not. I love
            classical piano and I can get you started and well on your way, but
            it&apos;s not my specialty.
          </p>
          <p className="text-gray-700 mb-3">
            My specialty is getting you (or your children) to be creative and to
            express yourselves: learning how to improvise, compose and write
            songs.
          </p>
          <p className="text-gray-700">
            I do take students through their piano grades (without fail, and
            about half of them with a distinction), but I believe music is not
            about grades. It&apos;s about expressing yourself and learning a
            skill you can truly love.
          </p>
        </div>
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
