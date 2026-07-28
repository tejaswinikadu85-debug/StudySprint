function getRelativeDate(daysFromToday) {
  const date = new Date();

  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);

  return date.toISOString().slice(0, 10);
}

const createdAt = new Date().toISOString();

const initialTasks = [
  {
    id: "task-1",
    title: "Complete algebra worksheet",
    description:
      "Finish questions 1–20 from the quadratic equations worksheet.",
    subject: "Mathematics",
    priority: "high",
    dueDate: getRelativeDate(1),
    completed: false,
    createdAt,
    updatedAt: createdAt,
    completedAt: null,
  },
  {
    id: "task-2",
    title: "Revise chemical bonding",
    description:
      "Review ionic, covalent and metallic bonding before the quiz.",
    subject: "Chemistry",
    priority: "high",
    dueDate: getRelativeDate(2),
    completed: false,
    createdAt,
    updatedAt: createdAt,
    completedAt: null,
  },
  {
    id: "task-3",
    title: "Read history chapter",
    description:
      "Read the chapter and write five important revision points.",
    subject: "History",
    priority: "medium",
    dueDate: getRelativeDate(3),
    completed: false,
    createdAt,
    updatedAt: createdAt,
    completedAt: null,
  },
  {
    id: "task-4",
    title: "Prepare English presentation",
    description:
      "Create the introduction and main presentation slides.",
    subject: "English",
    priority: "medium",
    dueDate: getRelativeDate(5),
    completed: false,
    createdAt,
    updatedAt: createdAt,
    completedAt: null,
  },
  {
    id: "task-5",
    title: "Practise JavaScript arrays",
    description:
      "Complete array methods exercises using map, filter and reduce.",
    subject: "Computer Science",
    priority: "low",
    dueDate: getRelativeDate(6),
    completed: false,
    createdAt,
    updatedAt: createdAt,
    completedAt: null,
  },
  {
    id: "task-6",
    title: "Submit physics lab notes",
    description:
      "Check calculations and submit the completed experiment notes.",
    subject: "Physics",
    priority: "high",
    dueDate: getRelativeDate(-1),
    completed: true,
    createdAt,
    updatedAt: createdAt,
    completedAt: createdAt,
  },
];

export default initialTasks;