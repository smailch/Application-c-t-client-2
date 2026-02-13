export let lastId = 0;
export const Tab = [];


export const addEntry = (data, { useUnshift = false } = {}) => {
  lastId += 1;
  const entry = { id: lastId, ...data };
  if (useUnshift) {
    Tab.unshift(entry);
  } else {
    Tab.push(entry);
  }
  return entry;
};


addEntry({ name: "Alpha", role: "dev" });
addEntry({ name: "Bravo", role: "design" });
addEntry({ name: "Charlie", role: "qa" }, { useUnshift: true });


export const Search = (arr, id) => arr.find((item) => item.id === id) || null;


const wantedId = 2;
console.log(`Recherche id=${wantedId} =>`, Search(Tab, wantedId));
