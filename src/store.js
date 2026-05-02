// Shared in-memory store — admin manages all, teacher writes, student reads

export const store = {
  admins: [
    { id: 1, username: "admin", password: "admin123", name: "Admin", email: "admin@eduportal.com" },
  ],

  teachers: [
    { id: 1, username: "teacher", password: "teacher123", name: "Teacher", email: "teacher@eduportal.com", subject: "Mathematics", status: "active" },
  ],

  students: [
    { id: 1, username: "student", password: "student123", name: "Student", email: "student@eduportal.com", status: "active" },
  ],

  assignments: [
    { id: 1, title: "Math Homework", subject: "Mathematics", deadline: "2025-07-20", postedBy: "teacher" },
    { id: 2, title: "Science Report", subject: "Science", deadline: "2025-07-25", postedBy: "teacher" },
  ],

  reminders: [
    { id: 1, title: "Parent Meeting", description: "At 3pm in hall", date: "2025-07-18", postedBy: "teacher" },
  ],

  notes: [
    { id: 1, title: "Algebra Notes", subject: "Mathematics", date: "2025-07-10", fileName: "algebra.pdf", fileURL: null, postedBy: "teacher" },
  ],

  submissions: [], // { assignmentId, studentUsername }

  nextId: 30,
};
