import { useState } from "react";
import { store } from "../store";
import { FiUpload, FiCheck, FiClock, FiAlertCircle } from "react-icons/fi";

function humanDeadline(deadline) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(deadline);
  due.setHours(0, 0, 0, 0);
  const diff = Math.round((due - today) / (1000 * 60 * 60 * 24));

  if (diff < 0) return { label: "Deadline passed", urgent: true };
  if (diff === 0) return { label: "Due today!", urgent: true };
  if (diff === 1) return { label: "Due tomorrow", urgent: true };
  if (diff <= 3) return { label: `Due in ${diff} days`, urgent: true };
  return { label: `Due in ${diff} days`, urgent: false };
}

export default function AssignmentCard({ id, title, subject, deadline }) {
  const studentUsername = localStorage.getItem("username");
  const alreadySubmitted = store.submissions.some(
    (s) => s.assignmentId === id && s.studentUsername === studentUsername
  );

  const [file, setFile] = useState(null);
  const [submitted, setSubmitted] = useState(alreadySubmitted);
  const [showPopup, setShowPopup] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const isLate = today > deadline;
  const { label: deadlineLabel, urgent } = humanDeadline(deadline);

  const handleSubmit = () => {
    if (!file) return alert("Please pick a file first!");
    setShowPopup(true);
    store.submissions.push({ assignmentId: id, studentUsername });
    setTimeout(() => { setShowPopup(false); setSubmitted(true); }, 1400);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm card-hover p-5 relative overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl ${submitted ? "bg-green-400" : isLate ? "bg-red-400" : "bg-blue-500"}`} />

      <div className="flex items-start justify-between mb-3 mt-1">
        <div className="flex-1">
          <h2 className="font-bold text-gray-900 text-base leading-tight">{title}</h2>
          <p className="text-sm text-gray-500 mt-0.5">{subject}</p>
        </div>
        {submitted ? (
          <span className="flex items-center gap-1 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
            <FiCheck size={11} /> Done!
          </span>
        ) : isLate ? (
          <span className="flex items-center gap-1 bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-1 rounded-full">
            <FiAlertCircle size={11} /> Missed
          </span>
        ) : (
          <span className="flex items-center gap-1 bg-yellow-100 text-yellow-700 text-xs font-semibold px-2.5 py-1 rounded-full">
            <FiClock size={11} /> Pending
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 text-sm mb-4">
        <span className="text-gray-400">📅</span>
        <span className={`font-semibold ${isLate ? "text-red-500" : urgent ? "text-orange-500" : "text-green-600"}`}>
          {deadlineLabel}
        </span>
        <span className="text-gray-300 text-xs">({deadline})</span>
      </div>

      {!submitted && !isLate && (
        <>
          <label className="block w-full border-2 border-dashed border-gray-200 hover:border-blue-300 rounded-xl p-3 text-center cursor-pointer transition-colors mb-3 bg-gray-50 hover:bg-blue-50">
            <FiUpload className="mx-auto text-gray-400 mb-1" />
            <span className="text-xs text-gray-500">{file ? file.name : "Click here to pick your file"}</span>
            <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
          </label>
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-all hover:scale-[1.02]"
          >
            Submit Assignment
          </button>
        </>
      )}

      {!submitted && isLate && (
        <p className="text-red-400 text-sm font-medium flex items-center gap-1.5">
          <FiAlertCircle /> Sorry, the deadline has passed for this one.
        </p>
      )}

      {submitted && (
        <p className="text-green-600 text-sm font-medium flex items-center gap-1.5">
          <FiCheck /> Great job — this one's submitted! ✨
        </p>
      )}

      {showPopup && (
        <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold text-gray-700">Submitting your work...</p>
        </div>
      )}
    </div>
  );
}
