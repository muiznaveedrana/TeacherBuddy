import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | FreeMathPrintable.com",
  description:
    "Contact FreeMathPrintable.com - report a worksheet mistake, request a topic, or ask a question about our free maths printables.",
  alternates: { canonical: "/contact" },
};

const SUPPORT_EMAIL = "support@freemathprintable.com";
const PRIVACY_EMAIL = "privacy@freemathprintable.com";

export default function ContactPage() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Contact Us</h1>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <p className="text-gray-700 leading-relaxed">
              We&apos;d love to hear from teachers, parents and tutors who use our worksheets. Email us and we aim to
              reply within two working days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">General questions and feedback</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Found a mistake in a worksheet, want a topic we don&apos;t have yet, or having trouble downloading a PDF?
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-block px-5 py-2 rounded-lg bg-blue-700 text-white font-semibold hover:bg-blue-800"
            >
              {SUPPORT_EMAIL}
            </a>
            <p className="text-gray-600 text-sm mt-3">
              When reporting a mistake, please include the worksheet&apos;s web address (URL) and the question number.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy and data requests</h2>
            <p className="text-gray-700 leading-relaxed">
              For questions about your data or cookies, email{" "}
              <a href={`mailto:${PRIVACY_EMAIL}`} className="text-blue-700 hover:text-blue-800 underline">{PRIVACY_EMAIL}</a>.
              See our <Link href="/privacy" className="text-blue-700 hover:text-blue-800 underline">Privacy Policy</Link> for details.
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© {new Date().getFullYear()} FreeMathPrintable.com. All rights reserved.</p>
          <div className="mt-4 space-x-4">
            <Link href="/" className="text-gray-300 hover:text-white">Home</Link>
            <Link href="/about" className="text-gray-300 hover:text-white">About</Link>
            <Link href="/privacy" className="text-gray-300 hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-300 hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
