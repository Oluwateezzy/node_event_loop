# Mini Event Loop Simulation 🚀

An educational implementation of the JavaScript Event Loop from scratch. This project is designed to help developers understand how JavaScript handles asynchronous operations, task prioritization, and concurrency in a single-threaded environment.

## 🌟 Overview

The **Mini Event Loop** is a simplified model of the engine (like V8 or SpiderMonkey) and the environment (like Node.js or the browser). It simulates the core mechanisms that decide the execution order of your code.

### Key Components

1.  **The Call Stack**: Manages the currently executing function. If the stack is not empty, the world waits.
2.  **Microtask Queue**: High-priority tasks that run immediately after the current script (e.g., `Promise.then`).
3.  **Macrotask Queue**: Tasks scheduled for the next cycle (e.g., `setTimeout`).
4.  **The Scheduler (The Loop)**: The heart of the simulation that checks the stack and drains the queues in the correct order.

## 🚀 How to Run

Ensure you have [Node.js](https://nodejs.org/) installed, then run the main simulation:

```bash
node event_loop.js
```

## 🧪 Testing

We've included a test suite in the `tests/` directory to verify more complex scenarios. Run them all with:

```bash
node tests/test_prioritization.js && node tests/test_nesting.js && node tests/test_multiple_ticks.js
```

### Test Case Descriptions

- **`test_prioritization.js`**: Confirms microtasks run before macrotasks even if scheduled in reverse.
- **`test_nesting.js`**: Demonstrates how nested microtasks are prioritized.
- **`test_multiple_ticks.js`**: Shows that only one macrotask is processed per loop tick.

## 🧠 Learning Objectives

- **Microtask Priority**: See firsthand why Promises always run before Timeouts.
- **Run-to-Completion**: Understand that synchronous code must finish before anything else can start.
- **Blocking Code**: Experiment with what happens when the Call Stack is never cleared.

## 👨‍💻 Structure of the Simulation

- **`pushToStack(fn, args)`**: Mimics the synchronous execution of a script.
- **`setTimeoutSimulation(fn, delay)`**: Mimics the browser/Node.js API for macrotasks.
- **`promiseResolveSimulation(fn)`**: Mimics the Promise API for microtasks.
- **`tick()`**: Represents one iteration of the event loop.
- **`run()`**: Keeps the simulation alive until all tasks are finished.

---
Built with ❤️ for educational purposes.
