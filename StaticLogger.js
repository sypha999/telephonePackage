const {Observer} = require('./Observer.js');

class StaticLogger extends Observer {
    update(phoneNumber) {
        console.log(`Now Dialling 2347023232`);
    }
}

module.exports = {StaticLogger };