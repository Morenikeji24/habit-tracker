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

export function markCompleted(habitId) {
  const habit = habitContainer.find((habit) => habit.id === habitId);
  if (!habit) {
    return;
  }
  const date = new Date().toISOString().split("T")[0];

  if (!habit.completedDates.includes(date)) {
    habit.completed = true;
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
