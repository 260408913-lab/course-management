# University Course Management System

A Node.js ES-module assignment demonstrating asynchronous callbacks, ES6 classes, `Object.defineProperty()` immutability, and array manipulation.

## File Organization
- `models.js`: Defines and exports the `Student` class with a non-writable, non-configurable `id` descriptor, `addCourse()`, and `getAverage()`.
- `database.js`: Simulates a 2-second asynchronous database read via `setTimeout` and a callback.
- `analytics.js`: Exports `calculateClassAverage()`, `findTopStudent()` (using `.reduce()`), and `filterStudents()` (higher-order filter).
- `main.js`: Hydrates `Student` instances, verifies `id` immutability, and prints the analytics report.

## Challenges Faced
- Ensuring `id` cannot be overwritten or reconfigured in strict/ES-module mode while keeping it enumerable for inspection.
- Avoiding mutating the raw records returned by the callback when constructing `Student` instances.