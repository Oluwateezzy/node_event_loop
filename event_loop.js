/* 
  STEP 1: The Foundation
  Objective: Initialize the Call Stack, Macrotask Queue, and Microtask Queue.

  Tasks:
  1. Initialize `this.callStack` as an empty array.
  2. Initialize `this.macrotaskQueue` as an empty array.
  3. Initialize `this.microtaskQueue` as an empty array.
  4. Implement `pushToStack(fn, args)` to add a function call to the stack.
*/

class MiniEventLoop {
  constructor() {
    // Initialize your stacks and queues here
    this.callStack = [];
    this.microtaskQueue = [];
    this.macrotaskQueue = [];
  }

  pushToStack(fn, args = []) {
    // Each call should be an object: { name: fn.name, args }
    // Push it to your callStack
    this.callStack.push({
      name: fn.name,
      args
    })
    console.log(`[STACK] Pushed: ${fn.name}`);

    // Execute the function immediately
    fn(...args);
    
    this.callStack.pop();
    console.log(`[STACK] Popped: ${fn.name}`);
  }

  /* 
    STEP 2: The Scheduler
    Objective: Implement the loop that decides what to execute next.

    1. Implement `processMicrotasks`: While `microtaskQueue` is not empty, shift and execute (log) each task.
    2. Implement `processMacrotask`: If `macrotaskQueue` is not empty, shift and execute (log) the first task.
    3. Implement `tick`: 
       a. Clear the Call Stack (simulated).
       b. Run all microtasks.
       c. Run ONE macrotask.
  */

  processMicrotasks() {
    console.log(`--- Processing Microtasks ---`);
    // Loop through microtaskQueue and execute them
    while(this.microtaskQueue.length > 0) {
      const task = this.microtaskQueue.shift();
      console.log(`[MICROTASK] Executing: ${task.name}`);
      task.fn();
    }
  }

  processMacrotask() {
    console.log(`--- Processing ONE Macrotask ---`);
    // Get the first task from macrotaskQueue and execute it
    if(this.macrotaskQueue.length > 0) {
      const task = this.macrotaskQueue.shift();
      console.log(`[MACROTASK] Executing: ${task.name}`);
      task.fn();
    }
  }

  tick() {
    console.log(`--- Processing Tick ---`);
    // 1. Process all microtasks first
    this.processMicrotasks();
    
    // 2. Process exactly ONE macrotask
    this.processMacrotask();
  }

  /* 
    STEP 3: Simulating Async APIs
    Objective: Create methods that mimic standard async behaviors.

    Tasks:
    1. Implement `setTimeoutSimulation(fn, delay)`: Simply push to `macrotaskQueue`. 
       (We'll ignore the actual timer for simplicity, just treat it as "eventual" execution).
    2. Implement `promiseResolveSimulation(fn)`: Push to `microtaskQueue`.
    3. Implement `run()`: A loop that calls `tick()` as long as 
       `microtaskQueue` OR `macrotaskQueue` has tasks.
  */

  setTimeoutSimulation(fn, name = 'setTimeout') {
    // Push to macrotaskQueue
    this.macrotaskQueue.push({ name, fn });
  }

  promiseResolveSimulation(fn, name = 'Promise.then') {
    // Push to microtaskQueue
    this.microtaskQueue.push({ name, fn });
  }

  run() {
    console.log('=== Event Loop Started ===');
    // loop while there are tasks in either queue
    while(this.microtaskQueue.length > 0 || this.macrotaskQueue.length > 0) {
      this.tick();
    }
    console.log('=== Event Loop Finished ===');
  }
}

module.exports = MiniEventLoop;

if (require.main === module) {
  // Example usage
  const loop = new MiniEventLoop();

  loop.pushToStack(function main() {
    console.log('1: Main Start');
    
    loop.setTimeoutSimulation(() => {
      console.log('2: Timeout callback');
    }, 0);
    loop.promiseResolveSimulation(() => {
      console.log('3: Promise callback');
    });
    loop.promiseResolveSimulation(() => {
      console.log('4: Another Promise callback');
    });
    console.log('5: Main End');
  });
  loop.run();
}