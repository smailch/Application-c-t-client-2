export const calculateTotalMarks = (students = []) => {
  // Ajoute 15 points aux notes < 50, puis calcule la somme des notes > 50
  let withBonus = students.map((student) => ({
    ...student,marks: student.marks < 50 ? student.marks + 15 : student.marks,}));

  let passed = withBonus.filter((student) => student.marks > 50);

  let total = passed.reduce((sum, student) => sum + student.marks, 0);
  return total;
};

// Exemple rapide
const students = [
  { name: "John", id: 123, marks: 98 },
  { name: "Baba", id: 101, marks: 23 },
  { name: "John", id: 200, marks: 45 },
  { name: "Wick", id: 115, marks: 75 },
];

console.log(calculateTotalMarks(students));