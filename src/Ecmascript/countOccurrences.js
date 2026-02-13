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