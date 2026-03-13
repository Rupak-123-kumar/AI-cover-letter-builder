import { useNavigate } from "react-router-dom";
import { FaRobot, FaFileAlt, FaDownload } from "react-icons/fa";

export default function Home() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center pt-28 px-6">

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Build Your
          <span className="text-purple-600 animate-pulse ml-3">
            AI Cover Letter
          </span>
        </h1>

        <p className="max-w-2xl text-lg text-gray-600 mb-10">
          Create professional cover letters instantly using AI.
          Generate, edit, and download your cover letter in seconds.
        </p>

        <button
          onClick={() => navigate("/cover-letter")}
          className="bg-purple-600 text-white px-10 py-4 rounded-xl font-semibold shadow-lg hover:bg-purple-700 hover:scale-105 transition duration-300"
        >
          Create Cover Letter
        </button>

      </section>

      {/* Feature Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6 mt-24">

        {/* Card 1 */}
        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">

          <div className="flex justify-center mb-4 text-purple-600 text-4xl">
            <FaRobot />
          </div>

          <h3 className="text-xl font-semibold mb-2">
            AI Powered Writing
          </h3>

          <p className="text-gray-600 text-sm">
            Instantly generate professional cover letters using advanced AI.
          </p>

        </div>

        {/* Card 2 */}
        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">

          <div className="flex justify-center mb-4 text-purple-600 text-4xl">
            <FaFileAlt />
          </div>

          <h3 className="text-xl font-semibold mb-2">
            Easy Editing
          </h3>

          <p className="text-gray-600 text-sm">
            Customize and edit your cover letter easily before downloading.
          </p>

        </div>

        {/* Card 3 */}
        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">

          <div className="flex justify-center mb-4 text-purple-600 text-4xl">
            <FaDownload />
          </div>

          <h3 className="text-xl font-semibold mb-2">
            Instant PDF Download
          </h3>

          <p className="text-gray-600 text-sm">
            Download your professional cover letter in PDF format instantly.
          </p>

        </div>

      </section>

      {/* CTA Section */}
      {/* <section className="text-center mt-24 pb-20 px-6">

        <h2 className="text-3xl font-bold mb-6">
          Start Creating Your Cover Letter Today
        </h2>

        <button
          onClick={() => navigate("/cover-letter")}
          className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Get Started
        </button>

      </section> */}

    </div>
  );
}