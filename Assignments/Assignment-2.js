const EventEmitter = require('events');

const event1 = new EventEmitter();

event1.on('login' , (name) => {
    console.log(`${name}, You are logged in successfully !!\n`);
});

event1.on('assignment' , () => {
    console.log(`Assignment submitted successfully.\n`);
});

event1.on('logout' , (name) => {
    console.log(`${name}, logged out successfully !!\n`);
});

event1.on('exit' , () => {
    console.log(`Exiting Application...\n`);
});

event1.emit('login', 'Atisha');
event1.emit('assignment');
event1.emit('logout', 'Atisha');
event1.emit('exit');