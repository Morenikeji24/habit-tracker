export const habitContainer = [];

export class Habit {
  constructor(name, note) {
    this.name = name;
    this.note = note;
    this.id = crypto.randomUUID();
    this.completed = false;
    this.completedDates = [];
  }
}

export function createHabit(name, note) {
  const habit = new Habit(name, note);
  habitContainer.push(habit);
  return habit;
}

export function deleteHabit(habitId) {
  const index = habitContainer.findIndex((habit) => habit.id === habitId);

  if (index !== -1) {
    habitContainer.splice(index, 1);
  }
}

function isCompletedToday(habit) {
  const today = new Date().toISOString().split("T")[0];

  return habit.completedDates.includes(today);
}

export function markCompleted(habitId) {
  const habit = habitContainer.find((habit) => habit.id === habitId);
  if (!habit) {
    return;
  }
  const date = new Date().toISOString().split("T")[0];

  if (!habit.completedDates.includes(date)) {
    habit.completedDates.push(date);
  }
}

export function trackHabit(habitId) {
  const habit = habitContainer.find((habit) => habit.id === habitId);

  if (!habit) {
    return 0;
  }

  return habit.completedDates.length;
}

export function saveHabits(habits) {
  localStorage.setItem("habits", JSON.stringify(habits));
}

export function loadHabits() {
  const habits = JSON.parse(localStorage.getItem("habits")) || [];

  habitContainer.length = 0;
  habitContainer.push(...habits);

  return habits;
}

export function renderHabits() {
  const habitCardContainer = document.querySelector(".habit-list");
  habitCardContainer.innerHTML = "";

  habitContainer.forEach((habit) => {
    const completedToday = isCompletedToday(habit);
    const streak = trackHabit(habit.id);

    const card = document.createElement("div");
    card.classList.add("habit-card");
    card.dataset.id = habit.id;

    const cardInfo = document.createElement("div");
    cardInfo.classList.add("habit-info");

    const habitName = document.createElement("h3");
    habitName.textContent = habit.name;

    const habitNote = document.createElement("p");
    habitNote.textContent = habit.note;

    const cardStats = document.createElement("div");
    cardStats.classList.add("habit-stats");

    const habitStats = document.createElement("span");
    habitStats.textContent = `Completed: ${streak} days`;

    const cardActions = document.createElement("div");
    cardActions.classList.add("habit-actions");

    const completeButton = document.createElement("button");
    completeButton.classList.add("complete-btn");
    completeButton.dataset.id = habit.id;
    completeButton.textContent = "✓ Complete";
    if (completedToday) {
      completeButton.textContent = "Completed ✓";
      completeButton.disabled = true;
    }

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.dataset.id = habit.id;
    deleteButton.textContent = "Delete";

    cardActions.append(completeButton, deleteButton);
    cardStats.appendChild(habitStats);
    cardInfo.append(habitName, habitNote);
    card.append(cardInfo, cardStats, cardActions);
    habitCardContainer.appendChild(card);
  });
}
