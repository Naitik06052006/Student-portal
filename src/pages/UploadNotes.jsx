import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { store } from "../store";
import { FiUploadCloud, FiArrowLeft, FiCheck } from "react-icons/fi";

export default function UploadNotes() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [file, setFile] = useState(null);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return alert("Don't forget to pick a file!");
    const fileURL = URL.createObjectURL(file);
    store.notes.push({ id: store.nextId++, title, subject, date, fileName: file.name, fileURL });
    setDone(true);
    setTimeout(() => navigate("/teacher-dashboard"), 2000);
  };

  if (done) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center animate-fade-in-up">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheck className="text-green-600 text-4xl" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Notes uploaded! 🎉</h2>
          <p className="text-gray-500">Your students can now download them. Taking you back...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <Link to="/teacher-dashboard" className="flex items-center gap-2 text-gray-500 hover:text-gray-800 text-sm font-medium mb-6 transition-colors">
          <FiArrowLeft /> Back to my dashboard
        </Link>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">📚</div>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">Upload Class Notes</h2>
              <p className="text-sm text-gray-500">Students will be able to download these straight away.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">What are these notes about?</label>
              <input type="text" placeholder="e.g. Algebra — Chapter 3 Summary" className="w-full border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Which subject?</label>
              <input type="text" placeholder="e.g. Mathematics" className="w-full border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" value={subject} onChange={(e) => setSubject(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date of the class</label>
              <input type="date" className="w-full border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Attach the file</label>
              <label className={`flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl p-8 cursor-pointer transition-colors ${file ? "border-indigo-400 bg-indigo-50" : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50"}`}>
                <FiUploadCloud className={`text-4xl mb-2 ${file ? "text-indigo-500" : "text-gray-300"}`} />
                {file ? (
                  <p className="text-sm font-semibold text-indigo-600">{file.name} ✓</p>
                ) : (
                  <>
                    <p className="text-sm font-semibold text-gray-600">Click to choose a file</p>
                    <p className="text-xs text-gray-400 mt-1">PDF, Word, PowerPoint — anything works</p>
                  </>
                )}
                <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} required />
              </label>
            </div>

            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl text-sm transition-all hover:scale-[1.02] shadow-lg shadow-indigo-200">
              Upload & share with students
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
