const MiniEventLoop = require('../event_loop');

const loop = new MiniEventLoop();

console.log('--- TEST: Nested Tasks ---');
loop.pushToStack(function testNesting() {
  loop.setTimeoutSimulation(() => {
    console.log('1: Outer Macrotask');
    loop.promiseResolveSimulation(() => {
      console.log('2: Microtask scheduled inside Macrotask');
    });
  }, 0);

  loop.promiseResolveSimulation(() => {
    console.log('3: Outer Microtask');
    loop.promiseResolveSimulation(() => {
      console.log('4: Microtask scheduled inside Microtask');
    });
  });
});

loop.run();
