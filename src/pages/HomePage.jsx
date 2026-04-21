import React, { useState, useEffect } from "react";
import Calendar from "../components/Calendar";
import TaskCard from "../components/TaskCard";
import AddTaskForm from "../components/AddTaskForm";
import { ref, onValue, remove, update } from "firebase/database";
import { auth, database } from "../utils/firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const startOfMonth = new Date(year, month, 1);
    const endOfMonth = new Date(year, month + 1, 0);

    const tasksRef = ref(database, `tasks/${user.uid}`);

    const unsubscribe = onValue(tasksRef, (snapshot) => {
      const allTasks = snapshot.val();
      const parsedTasks = {};

      if (allTasks) {
        Object.entries(allTasks).forEach(([dateStr, taskGroup]) => {
          const taskDate = new Date(dateStr);
          if (taskDate >= startOfMonth && taskDate <= endOfMonth) {
            parsedTasks[dateStr] = Object.entries(taskGroup).map(
              ([id, task]) => ({
                id,
                ...task,
              })
            );
          }
        });
      }

      setTasks(parsedTasks);
    });

    return () => unsubscribe();
  }, [selectedDate]);

  const getCategoryDotColor = (category) => {
    switch (category) {
      case "weightlifting":
        return "red";
      case "cardio":
        return "blue";
      case "mindfulness":
        return "green";
      case "misc":
        return "gray";
      default:
        return "black";
    }
  };

  const dateKey = selectedDate.toISOString().split("T")[0];
  const tasksForSelectedDate = tasks[dateKey] || [];

  const handleDelete = (taskId) => {
    const user = auth.currentUser;
    if (!user) return;

    const taskRef = ref(database, `tasks/${user.uid}/${dateKey}/${taskId}`);
    remove(taskRef);
  };

  const handleEdit = (taskId, updatedTask) => {
    const user = auth.currentUser;
    if (!user) return;

    const taskRef = ref(database, `tasks/${user.uid}/${dateKey}/${taskId}`);
    update(taskRef, updatedTask);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div className="homepage">
      <header className="homepage-header">
        <h2>Welcome to BetterTrack!</h2>
        {user ? (
          <div className="user-info">
            <p>Logged in as: {user.email}</p>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div className="user-info">
            <p>Please log in to view your calendar.</p>
            <Link to="/login" className="btn secondary">
              Sign In
            </Link>
          </div>
        )}
      </header>

      <section className="calendar-section">
        <button
          onClick={() => setSelectedDate(new Date())}
          className="go-to-today"
        >
          Go to Today
        </button>
        <Calendar
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          tasks={tasks}
          getCategoryDotColor={getCategoryDotColor}
        />
      </section>

      <section className="task-section">
        <h3>Tasks for {selectedDate.toDateString()}</h3>
        <button
          onClick={() => setShowAddForm((prev) => !prev)}
          className="add-task-toggle"
        >
          {showAddForm ? "Cancel" : "Add Task"}
        </button>

        {showAddForm && (
          <AddTaskForm
            selectedDate={selectedDate}
            onClose={() => setShowAddForm(false)}
          />
        )}

        <div className="task-list">
          {tasksForSelectedDate.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
