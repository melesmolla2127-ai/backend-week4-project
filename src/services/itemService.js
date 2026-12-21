let items = [
  {
    id: 1,
    name: "Black Backpack",
    description: "Black bag with a blue notebook inside",
    location: "Main Library",
    type: "lost",
    status: "open",
    dateReported: "2026-12-17"
  },
  {
    id: 2,
    name: "Student ID Card",
    description: "University student ID card",
    location: "Cafeteria",
    type: "found",
    status: "open",
    dateReported: "2026-12-17"
  },
  {
    id: 3,
    name: "Samsung Phone",
    description: "Black Samsung smartphone",
    location: "Engineering Building",
    type: "lost",
    status: "open",
    dateReported: "2026-12-18"
  },
  {
    id: 4,
    name: "USB Charger",
    description: "White USB-C charger",
    location: "Computer Lab",
    type: "found",
    status: "open",
    dateReported: "2026-12-18"
  },
  {
    id: 5,
    name: "Notebook",
    description: "Blue mathematics notebook",
    location: "Lecture Hall",
    type: "lost",
    status: "open",
    dateReported: "2026-12-19"
  },
  {
    id: 6,
    name: "House Keys",
    description: "Three keys with a metal keychain",
    location: "Sports Field",
    type: "found",
    status: "open",
    dateReported: "2026-12-19"
  }
];

export function getAllItems(filters = {}) {
  let result = [...items];

  if (filters.type) {
    result = result.filter(item => item.type === filters.type);
  }

  if (filters.status) {
    result = result.filter(item => item.status === filters.status);
  }
if (filters.search) {
    const searchText = filters.search.toLowerCase();

    result = result.filter(item =>
      item.name.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText)
    );
  }
  return result;
}
export function getSummarys(){
   return summary={
    open: items.filter(item => item.status === "open").length,

    claimed: items.filter(item => item.status === "claimed").length,

    lost: items.filter(item => item.type === "lost").length,

    found: items.filter(item => item.type === "found").length
  };
 
}

export function getItemById(id) {
  return items.find(item => item.id === id);
}

export function createItem(data) {
  const newItem = {
    id: items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1,
    name: data.name.trim(),
    description: data.description.trim(),
    location: data.location.trim(),
    type: data.type,
    status: "open",
    dateReported: new Date().toISOString().split("T")[0]
  };

  items.push(newItem);
  return newItem;
}

export function updateItem(id, data) {
  const item = getItemById(id);

  if (!item) {
    return null;
  }

  const allowedFields = ["name", "description", "location", "type"];

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      item[field] = field === "type" ? data[field] : data[field].trim();
    }
  }t

  return item;
}

export function claimItem(id) {
  const item = getItemById(id);

  if (!item) {
    return null;
  }

  if (item.status === "claimed") {
    const error = new Error("Item already claimed");
    error.status = 409;
    throw error;
  }

  item.status = "claimed";
  return item;
}

export function deleteItem(id) {
  const index = items.findIndex(item => item.id === id);

  if (index === -1) {
    return false;
  }

  items.splice(index, 1);
  return true;
}
