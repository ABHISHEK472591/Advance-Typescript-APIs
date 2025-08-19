"use strict";
//PICK
Object.defineProperty(exports, "__esModule", { value: true });
const displayProfile = (user) => {
    return [user.age, user.password];
};
const res = displayProfile({
    id: "asthakur",
    age: 12,
    password: '123455'
});
console.log(res);
//PARTIAL
//# sourceMappingURL=index.js.map