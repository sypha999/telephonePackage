# 📞 Telephone PhoneBook (Node.js)

## 📌 Overview

This project is a simple Node.js-based phonebook system that allows users to store, manage, and interact with contacts. It supports adding, removing, and dialing phone numbers, while persisting data to a local JSON file.

The system also implements the **Observer Pattern**, enabling external components to react whenever a phone number is dialed.

---

## ⚙️ Features

* Add new contacts (name + phone number)
* Prevent duplicate phone numbers
* Remove contacts by name or phone number
* Dial saved contacts
* Persistent storage using `phonebook.json`
* Observer pattern for event-driven notifications

---


---

## 🚀 Usage

### Install dependencies

No external dependencies required (uses built-in Node.js modules).

### Run the project

```bash
node index.js
```

---


## 🧠 Design Concepts

### Observer Pattern

The `Telephone` class notifies registered observers whenever a number is dialed. This allows for flexible extensions such as logging, analytics, or notifications without modifying core logic.

### Persistence

Contacts are stored in a `phonebook.json` file in the project directory, ensuring data is retained across application restarts.

