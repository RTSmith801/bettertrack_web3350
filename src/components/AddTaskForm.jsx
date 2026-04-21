import React, { useState } from "react";
import { auth, database } from "../utils/firebase";
import { ref, push } from "firebase/database";

const AddTaskForm = ({ selectedDate, onClose }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("weightlifting");
  const [notes, setNotes] = useState("");

  const getNormalizedDateKey = (date) => {
    const normalized = new Date(date);
    normalized.setHours(0, 0, 0, 0);
    return normalized.toISOString().split("T")[0];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const user = auth.currentUser;
    if (!user) return;

    const dateKey = getNormalizedDateKey(selectedDate);
    const tasksRef = ref(database, `tasks/${user.uid}/${dateKey}`);

    const newTask = {
      name,
      category,
      notes,
      date: dateKey,
      createdAt: new Date().toISOString(),
    };

    try {
      await push(tasksRef, newTask);
      onClose();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <label>Task Name (required)</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label>Category</label>
      <div className="radio-options">
        {["weightlifting", "cardio", "mindfulness", "misc"].map((type) => (
          <label key={type}>
            <input
              type="radio"
              name="category"
              value={type}
              checked={category === type}
              onChange={(e) => setCategory(e.target.value)}
            />
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </label>
        ))}
      </div>

      <label>Notes</label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Optional notes..."
      />

      <button type="submit">Save Task</button>
    </form>
  );
};

export default AddTaskForm;
