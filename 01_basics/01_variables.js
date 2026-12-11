const accountId = 144553
let   accountEmail = "hitesh@google.com"
var   accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // not allowed


accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "Bengaluru"

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/


console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

// comment
/*

// 1. VAR
// Redeclaration  : YES
// Reassignment  : YES
// Block Scope   : NO (Function Scope)
// Initialization: Optional

var a = 10;
var a = 20; // Allowed
a = 30;     // Allowed


// 2. LET
// Redeclaration  : NO (same scope)
// Reassignment  : YES
// Block Scope   : YES
// Initialization: Optional

let b = 10;
// let b = 20; // Error (same scope)
b = 30;        // Allowed


// 3. CONST
// Redeclaration  : NO (same scope)
// Reassignment  : NO
// Block Scope   : YES
// Initialization: Compulsory

const c = 10;
// const c = 20; // Error
// c = 30;       // Error


// 4. UNDEFINED
// Variable declared but value not assigned.

let d;
console.log(d); // undefined

*/