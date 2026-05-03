const { Telephone } = require('./telephone.js');
const {PhoneNumberLogger} = require('./PhoneNumberLogger.js');
const {StaticLogger} = require('./StaticLogger.js');

const telephone = new Telephone();
const phoneNumberLogger = new PhoneNumberLogger();
const staticLogger = new StaticLogger();

// Add observers
telephone.addObserver(phoneNumberLogger);
telephone.addObserver(staticLogger);

// Add contacts
telephone.addPhoneNumber("2347067847456", "Arinze");

// Dial
console.log("-----With observers active-----")
telephone.dialPhoneNumber("","Arinze");


// Add observers
telephone.removeObserver(phoneNumberLogger);
telephone.removeObserver(staticLogger);

// Dial
console.log("\n-----Without observers active-----")
telephone.dialPhoneNumber("2347067847456","");

telephone.removePhoneNumber("","Arinze");

// Dial should throw error
console.log("\n-----Without observers active-----")
telephone.dialPhoneNumber("2347067847456","");