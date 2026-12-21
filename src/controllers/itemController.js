import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  claimItem,
  deleteItem
} from "../services/itemService.js";

export function getItems(req, res) {
  const items = getAllItems({
    type: req.query.type,
    status: req.query.status,
    search: req.query.search
  });
  res.status(200).json(items);
}
export function getSummary(req, res) {
  const summary = getSummarys();  
  res.status(200).json(summary);
}
export function getItem(req, res) {
  const item = getItemById(Number(req.params.id));

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.status(200).json(item);
}

export function addItem(req, res) {
  const newItem = createItem(req.body);
  res.status(201).json(newItem);
}

export function editItem(req, res) {
  const updatedItem = updateItem(Number(req.params.id), req.body);

  if (!updatedItem) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.status(200).json(updatedItem);
}

export function claimReportedItem(req, res) {
  const claimedItem = claimItem(Number(req.params.id));

  if (!claimedItem) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.status(200).json(claimedItem);
}

export function removeItem(req, res) {
  const deleted = deleteItem(Number(req.params.id));

  if (!deleted) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.status(204).send();
}
