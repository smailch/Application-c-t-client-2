console.log("--------------1------------------");
export const findLongestWord = (words = []) => {
  let [...mots] = words;
  let motsAvecLongueur = mots.map((mot) => ({ mot, longueur: mot.length }));
  let plusLong = motsAvecLongueur.reduce(
    (max, courant) => (courant.longueur > max.longueur ? courant : max),
    { mot: "", longueur: 0 }
  );
  return plusLong;
};
console.log(findLongestWord(['alpha','beta','gamma','z']));
console.log("--------------2------------------");

export const countOccurrences = (nestedArrays = []) => {
  return nestedArrays.flat().reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
};

const input = [
  ["a", "b", "c"],
  ["c", "d", "f"],
  ["d", "f", "g"],
  ["a", "a"]
];

console.log(countOccurrences(input));


console.log("--------------3------------------");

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