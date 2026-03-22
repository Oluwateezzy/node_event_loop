const MiniEventLoop = require('../event_loop');

const loop = new MiniEventLoop();

console.log('--- TEST: Microtask Prioritization ---');
loop.pushToStack(function testPrioritization() {
  loop.setTimeoutSimulation(() => {
    console.log('Macrotask executed last');
  }, 0);

  loop.promiseResolveSimulation(() => {
    console.log('Microtask 1 executed first');
  });

  loop.promiseResolveSimulation(() => {
    console.log('Microtask 2 executed first');
  });
});

loop.run();
