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
