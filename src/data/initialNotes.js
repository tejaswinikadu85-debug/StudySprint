const createdAt = new Date().toISOString();

const initialNotes = [
  {
    id: "note-1",
    title: "Quadratic formula",
    content:
      "For ax² + bx + c = 0, use x = (-b ± √(b² - 4ac)) / 2a.",
    subject: "Mathematics",
    pinned: true,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: "note-2",
    title: "Types of chemical bonds",
    content:
      "Ionic bonds transfer electrons, covalent bonds share electrons, and metallic bonds contain delocalised electrons.",
    subject: "Chemistry",
    pinned: false,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: "note-3",
    title: "JavaScript array methods",
    content:
      "map transforms values, filter keeps matching values, and reduce combines values into one result.",
    subject: "Computer Science",
    pinned: true,
    createdAt,
    updatedAt: createdAt,
  },
];

export default initialNotes;