export default function validateItem(req, res, next) {
  const { name, description, location, type } = req.body ?? {};

if (req.method === "PATCH") {
  const allowedFields = ["name", "description", "location", "type"];

  const hasAllowedField = Object.keys(req.body ?? {}).some(field =>
    allowedFields.includes(field)
  );

  if (!hasAllowedField) {
    return res.status(400).json({
      error: "Provide at least one field to update"
    });
  }


    if (!hasAllowedField) {
      return res.status(400).json({
        error: "Provide at least one field to update"
      });
    }
  }

  if (req.method === "POST" || name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "A valid name is required" });
    }
  }

  if (req.method === "POST" || description !== undefined) {
    if (typeof description !== "string" || !description.trim()) {
      return res.status(400).json({ error: "A valid description is required" });
    }
  }

  if (req.method === "POST" || location !== undefined) {
    if (typeof location !== "string" || !location.trim()) {
      return res.status(400).json({ error: "A valid location is required" });
    }
  }

  if (req.method === "POST" || type !== undefined) {
    if (type !== "lost" && type !== "found") {
      return res.status(400).json({ error: "Type must be lost or found" });
    }
  }

  if (req.body?.status !== undefined || req.body?.id !== undefined) {
    return res.status(400).json({
      error: "You cannot change the id or status directly"
    });
  }

  next();
}
