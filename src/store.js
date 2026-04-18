// Shared in-memory store — teacher writes, student reads

export const store = {
  assignments: [
    { id: 1, title: "Math Homework", subject: "Mathematics", deadline: "2025-07-20" },
    { id: 2, title: "Science Report", subject: "Science", deadline: "2025-07-25" },
  ],
  reminders: [
    { id: 1, title: "Parent Meeting", description: "At 3pm in hall", date: "2025-07-18" },
  ],
  notes: [
    { id: 1, title: "Algebra Notes", subject: "Mathematics", date: "2025-07-10", fileName: "algebra.pdf", fileURL: null },
  ],
  submissions: [], // { assignmentId, studentUsername }
  nextId: 20,
};
