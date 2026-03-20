import Task from "../models/task.js";

export async function getTaks(req, res) {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
}

export async function createTaks(req, res) {
    const { title } = req.body;

    if (!title)
        return res.status(400).json({ Message: "titulo es requerido" });

    const task = await Task.create({ title });
    res.status(201).json(task);
}

export async function updateTaks(req, res) {
    const { id } = req.params;

    const update = await Task.findByIdAndUpdate(id, req.body, { new: true });

    if (!update)
        return res.status(404).json({ Message: "no existe" });

    res.json(update);
}

export async function deleteTaks(req, res) {
    const { id } = req.params;

    const deleted = await Task.findByIdAndDelete(id);

    if (!deleted)
        return res.status(404).json({ Message: "no existe" });

    res.json({ ok: true });
}