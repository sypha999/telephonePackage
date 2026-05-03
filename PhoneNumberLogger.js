const {Observer} = require('./Observer.js');

class PhoneNumberLogger extends Observer {
    update(phoneNumber) {
        console.log(`${phoneNumber}`);
    }
}

module.exports = { PhoneNumberLogger };