export class Habit {
  constructor(name) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.completed = false;
    this.completedDates = [];
  }

  markComplete(date) {}
}
