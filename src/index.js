import "./styles.css";
import { createHabit, renderHabits } from "./script.js";

const addButton = document.querySelector("#add-habit-btn");

addButton.addEventListener("click", (e) => {
  e.preventDefault();
  const habitName = document.querySelector("#habit-name").value;
  const habitNote = document.querySelector("#habit-note").value;

  createHabit(habitName, habitNote);
  renderHabits();
});

renderHabits();
