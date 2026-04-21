import React, { useState } from "react";

const TaskCard = ({ task, onDelete, onEdit }) => {
  const { id, name, category, notes, createdAt } = task;

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(name);
  const [editedCategory, setEditedCategory] = useState(category);
  const [editedNotes, setEditedNotes] = useState(notes);
  const createdAtDate = new Date(createdAt).toLocaleDateString();

  const handleSave = (e) => {
    e.preventDefault();
    onEdit(id, {
      name: editedName,
      category: editedCategory,
      notes: editedNotes,
      createdAt,
    });
    setIsEditing(false);
  };

  return (
    <div className="task-card">
      {isEditing ? (
        <form className="add-task-form" onSubmit={handleSave}>
          <label>Task Name (required)</label>
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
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
                  checked={editedCategory === type}
                  onChange={(e) => setEditedCategory(e.target.value)}
                />
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </label>
            ))}
          </div>

          <label>Notes</label>
          <textarea
            value={editedNotes}
            onChange={(e) => setEditedNotes(e.target.value)}
            placeholder="Optional notes..."
          />

          <button type="submit">Save Changes</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <div>
          <h4>{name}</h4>
          <p
            className={`category task-category-${editedCategory.toLowerCase()}`}
          >
            Category: {category}
          </p>
          <p className="notes">Notes: {notes || "No notes provided."}</p>
          <p className="created-at">Created at: {createdAtDate}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => onDelete(id)}>Delete</button>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
