console.log("This is console method on JS");
console.log("This is an error");
console.log("Waring message");
console.log("Information message");
console.log("Debugging details....");

//object-->JSON Format
const students=[
    {sname:"arun",Grade:"A"},
    {sname:"riya",Grade:"B"},
];
console.table(students);

console.group("Group logs");
console.group(Message-1);
console.group(Message-2);
console.groupEnd();

console.groupCollapsed("Collapsed group");
console.log("Message inside collaped group");
console.groupEnd();

let isAdult=false;
console.assert(isAdult,"This person is not adult!...");