const express = require("express");
const router = express.Router();
const { supabase } = require("../config/db");

// GET all menu
router.get("/", async (req, res) => {
  const { category, available } = req.query;
  let query = supabase
    .from("menu_items")
    .select("*")
    .order("position", { ascending: true });
  if (category) query = query.eq("category", category);
  if (available === "true") query = query.eq("available", true);
  const { data, error } = await query;
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET one menu
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return res.status(404).json({ error: error.message });
  res.json(data);
});

// POST menu
router.post("/", async (req, res) => {
  const payload = req.body;
  const newItem = {
    id: uuidv4(),
    name: payload.name,
    description: payload.description || "",
    price: payload.price || 0,
    currency: payload.currency || "KES",
    category: payload.category || "General",
    images: payload.images || [],
    dietary: payload.dietary || null,
    allergens: payload.allergens || null,
    available: payload.available !== false,
    position: payload.position || 999,
    created_at: new Date().toISOString(),
  };
  const { data, error } = await supabase
    .from("menu_items")
    .insert([newItem])
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// update menu
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const { data, error } = await supabase
    .from("menu_items")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// DELETE menu
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from("menu_items").delete().eq("id", id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
});

module.exports = router;
