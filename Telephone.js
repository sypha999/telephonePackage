const { Contact } = require('./contact.js');
const crypto = require('crypto');
const fs = require('fs');

class Telephone {

    #phoneBook = new Map();
    #observers = new Set();
    #filePath =  'phonebook.json';

    constructor() {
        this.#loadFromFile();
    }

    addObserver(observer) {
        this.#observers.add(observer);
    }

    removeObserver(observer) {
        this.#observers.delete(observer);
    }

    #notifyObservers(phoneNumber) {
        this.#observers.forEach(observer => {
            observer.update(phoneNumber);
        });
    }

    addPhoneNumber(phoneNumber, name) {
        if (!phoneNumber || !name) {
            throw new Error("phoneNumber and name are required");
        }

        for (const contact of this.#phoneBook.values()) {
            if (contact.name === name ) {
                throw new Error(`Name ${name} already exists in phonebook please try a different name`);
            }
            if (contact.phoneNumber === phoneNumber ) {
                throw new Error(`Phone number ${phoneNumber} already exists as ${contact.name}`);
            }
        }

        const id = crypto.randomUUID();
        const contact = new Contact(phoneNumber, name);

        this.#phoneBook.set(id, contact);
        this.#saveToFile();

        console.log(`Added ${contact.name} (${contact.phoneNumber})`);
    }

    removePhoneNumber(phoneNumber = "", name = "") {
        const { id, contact } = this.#findContact(phoneNumber, name);

        this.#phoneBook.delete(id);
        this.#saveToFile();

        console.log(`Removed ${contact.name} (${contact.phoneNumber})`);
    }

    dialPhoneNumber(phoneNumber = "", name = "") {
        if (!phoneNumber && !name) {
            throw new Error("Provide either phoneNumber or name");
        }

        const { contact } = this.#findContact(phoneNumber, name);
        console.log(`Dialling ${contact.name} with phone number ${contact.phoneNumber}...`);
        this.#notifyObservers(contact.phoneNumber);
    }


    #saveToFile() {
        const obj = Object.fromEntries(
            Array.from(this.#phoneBook.entries()).map(([id, contact]) => [
                id,
                { phoneNumber: contact.phoneNumber, name: contact.name }
            ])
        );

        fs.writeFileSync(this.#filePath, JSON.stringify(obj, null, 2));
    }

    #loadFromFile() {
        if (!fs.existsSync(this.#filePath)) return;

        const data = JSON.parse(fs.readFileSync(this.#filePath, 'utf-8'));

        for (const [id, contact] of Object.entries(data)) {
            this.#phoneBook.set(id, new Contact(contact.phoneNumber, contact.name));
        }
    }

    #findContact(phoneNumber = "", name = "") {
        for (const [id, contact] of this.#phoneBook.entries()) {

            if (phoneNumber && contact.phoneNumber === phoneNumber) {
                return { id, contact };
            }

            if (name && contact.name.toLowerCase() === name.toLowerCase()) {
                return { id, contact };
            }
        }

        throw new Error("Contact not found");
    }
}

module.exports = { Telephone };