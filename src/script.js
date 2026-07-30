export const habitContainer = [];

export class Habit {
  constructor(name, note) {
    this.name = name;
    this.note = note;
    this.id = crypto.randomUUID();
    this.completed = false;
    this.completedDates = [];
  }

  markComplete(date) {}
}

export function createHabit(name, note) {
  const habit = new Habit(name, note);
  habitContainer.push(habit);
  return habit;
}

export function deleteHabit(habitId) {
  const index = habitContainer.findIndex((habit) => habit.id === habitId);
  habitContainer.splice(index, 1);
}

export function toggleCompleted(habitId) {
  const habit = habitContainer.find((habit) => habit.id === habitId);
  const date = new Date().toISOString().split("T")[0];

  habit.completed = !habit.completed;
  habit.completedDates.push(date);
}

export function trackHabit(habitId) {
  const habit = habitContainer.find((habit) => habit.id === habitId);

  return habit.completedDates.length;
}

export function saveHabits(habits) {
  localStorage.setItem("habits", JSON.stringify(habits));
}

export function loadHabits() {
  return JSON.parse(localStorage.getItem("habits")) || [];
}
