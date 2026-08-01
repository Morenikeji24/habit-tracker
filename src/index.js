import "./styles.css";
import {
  createHabit,
  deleteHabit,
  loadHabits,
  markCompleted,
  renderHabits,
  saveHabits,
  trackHabit,
  habitContainer,
} from "./script.js";

const addButton = document.querySelector("#add-habit-btn");
const habitList = document.querySelector(".habit-list");
const habitForm = document.querySelector(".habit-form");

addButton.addEventListener("click", (e) => {
  e.preventDefault();
  const habitName = document.querySelector("#habit-name").value;
  const habitNote = document.querySelector("#habit-note").value;

  if (!habitName.trim()) {
    alert("Habit name is required");
    return;
  }

  createHabit(habitName, habitNote);
  document.querySelector("#habit-name").value = "";
  document.querySelector("#habit-note").value = "";
  saveHabits(habitContainer);
  renderHabits();
});

habitList.addEventListener("click", (e) => {
  e.preventDefault();

  if (e.target.matches(".delete-btn")) {
    const habitId = e.target.dataset.id;
    deleteHabit(habitId);
    saveHabits(habitContainer);
    renderHabits();
  }
  if (e.target.matches(".complete-btn")) {
    const habitid = e.target.dataset.id;
    markCompleted(habitid);
    saveHabits(habitContainer);
    renderHabits();
  }
});

loadHabits();
renderHabits();
