import Navbar from "../components/Navbar";

function Landing() {
  return (
    <div className="bg-gray-950 min-h-screen text-white">

      <Navbar />

      {/* Hero Section */}

      <div className="flex flex-col justify-center items-center text-center px-6 py-32">

        <h1 className="text-6xl font-bold mb-6 leading-tight">

          Build Your
          <span className="text-blue-500"> Project Portfolio</span>

        </h1>

        <p className="text-gray-400 text-lg max-w-xl mb-8">

          Upload, manage and showcase your projects professionally
          to impress recruiters and teachers.

        </p>

        <button className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg text-lg font-semibold transition">

          Get Started

        </button>

      </div>

    </div>
  );
}

export default Landing;