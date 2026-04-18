import { FiDownload, FiFileText, FiCalendar } from "react-icons/fi";

export default function NotesCard({ title, subject, date, fileName, fileURL }) {
  const ext = fileName ? fileName.split(".").pop().toUpperCase() : "FILE";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm card-hover p-5 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-indigo-500" />

      <div className="flex items-start gap-4 mt-1">
        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
          <FiFileText className="text-indigo-600 text-lg" />
          <span className="text-indigo-500 text-[9px] font-bold mt-0.5">{ext}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-base leading-tight truncate">{title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{subject}</p>
          <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1.5">
            <FiCalendar size={11} /> {date}
          </div>
        </div>
      </div>

      <div className="mt-4">
        {fileURL ? (
          <a
            href={fileURL}
            download={fileName}
            className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-all hover:scale-[1.02]"
          >
            <FiDownload /> Download Notes
          </a>
        ) : (
          <p className="text-center text-xs text-gray-400 italic py-2">No file attached</p>
        )}
      </div>
    </div>
  );
}
