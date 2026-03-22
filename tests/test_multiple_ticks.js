const MiniEventLoop = require('../event_loop');

const loop = new MiniEventLoop();

console.log('--- TEST: Multiple Ticks ---');
loop.pushToStack(function testMultipleTicks() {
  loop.setTimeoutSimulation(() => {
    console.log('Macrotask 1');
  }, 0);

  loop.setTimeoutSimulation(() => {
    console.log('Macrotask 2');
  }, 0);

  loop.promiseResolveSimulation(() => {
    console.log('Microtask 1');
  });
});

loop.run();
