import { useState } from "react";
import { Link } from "react-router-dom";
import { FiUploadCloud, FiArrowLeft, FiCheck } from "react-icons/fi";

export default function UploadAssignment() {
  const [file, setFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return alert("Pick a file first — your teacher needs something to mark!");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center animate-fade-in-up">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheck className="text-green-600 text-4xl" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Submitted! Great work 🎉</h2>
          <p className="text-gray-500 mb-1">{file.name}</p>
          <p className="text-gray-400 text-sm mb-5">Your teacher will review it soon.</p>
          <button
            onClick={() => { setFile(null); setSubmitted(false); }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all"
          >
            Submit another one
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <Link to="/student-dashboard" className="flex items-center gap-2 text-gray-500 hover:text-gray-800 text-sm font-medium mb-6 transition-colors">
          <FiArrowLeft /> Back to my dashboard
        </Link>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">📤</div>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">Submit Your Assignment</h2>
              <p className="text-sm text-gray-500">Upload your completed work and you're done!</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className={`flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl p-10 cursor-pointer transition-colors ${file ? "border-blue-400 bg-blue-50" : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"}`}>
              <FiUploadCloud className={`text-5xl mb-3 ${file ? "text-blue-500" : "text-gray-300"}`} />
              {file ? (
                <p className="text-sm font-semibold text-blue-600">{file.name} ✓</p>
              ) : (
                <>
                  <p className="text-sm font-semibold text-gray-600">Click to pick your file</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, Word, images — whatever your teacher asked for</p>
                </>
              )}
              <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} required />
            </label>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl text-sm transition-all hover:scale-[1.02] shadow-lg shadow-blue-200">
              Submit my assignment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
