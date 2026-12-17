import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | FreeMathPrintable.com",
  description:
    "About FreeMathPrintable.com - free printable maths worksheets for Kindergarten to Grade 6 (Reception to Year 6), made for teachers and parents.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="text-blue-700 hover:text-blue-800 font-semibold">
            ← Back to FreeMathPrintable.com
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About FreeMathPrintable.com</h1>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What we do</h2>
            <p className="text-gray-700 leading-relaxed">
              FreeMathPrintable.com is a library of free, printable maths worksheets for children aged 4 to 11 —
              Kindergarten to Grade 6 in the US, Reception to Year 6 in the UK. Every worksheet can be viewed online
              and downloaded as a PDF, with no sign-up and no cost.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Who it&apos;s for</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Teachers</strong> who need ready-to-print practice sheets for a lesson, starter or homework.</li>
              <li><strong>Parents</strong> who want extra practice at home that matches what their child learns at school.</li>
              <li><strong>Tutors and home educators</strong> who need a steady supply of varied, age-appropriate questions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How our worksheets are made</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Worksheets are organised by year group and topic, following the UK National Curriculum and the
              equivalent US Common Core grade levels: counting, addition and subtraction, multiplication and
              division, fractions, shapes, measurement, money, time and more.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We use software tools to help draft questions and layouts, and every worksheet is checked before it is
              published: the maths must be correct, the pictures must match the questions, and a child at that age
              must be able to answer it. If you spot a mistake, please{" "}
              <Link href="/contact" className="text-blue-700 hover:text-blue-800 underline">let us know</Link> and we
              will fix it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why it&apos;s free</h2>
            <p className="text-gray-700 leading-relaxed">
              The worksheet library is, and will stay, free. The site is supported by advertising, which pays for
              hosting and new worksheets. You can read how ads and cookies work on this site in our{" "}
              <Link href="/privacy" className="text-blue-700 hover:text-blue-800 underline">Privacy Policy</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Get started</h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/free-printables" className="px-5 py-2 rounded-lg bg-blue-700 text-white font-semibold hover:bg-blue-800">
                Browse all worksheets
              </Link>
              <Link href="/library" className="px-5 py-2 rounded-lg border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50">
                Open the library
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© {new Date().getFullYear()} FreeMathPrintable.com. All rights reserved.</p>
          <div className="mt-4 space-x-4">
            <Link href="/" className="text-gray-300 hover:text-white">Home</Link>
            <Link href="/contact" className="text-gray-300 hover:text-white">Contact</Link>
            <Link href="/privacy" className="text-gray-300 hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-300 hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
