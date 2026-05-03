class Contact {
    constructor(phoneNumber, name) {
        if (!phoneNumber || !name) {
            throw new Error("Both phoneNumber and name are required");
        }

        this.phoneNumber = phoneNumber;
        this.name = name;
    }
}

module.exports = {Contact};