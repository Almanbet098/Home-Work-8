let users = [
 {id: 1, name: "Вася"},
 {id: 2, name: "Петя"},
 {id: 3, name: "Маша"}
];

let user = users.find(u => u.id === 2);

console.log(user);
