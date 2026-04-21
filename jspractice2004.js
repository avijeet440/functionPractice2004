function printMe() {
  console.log("Hello World");
}
printMe();
function printMe2(param) {
  console.log(param);
}
printMe2("This is a parameter");
function printMe3(param1, param2) {
  console.log(param1 + " " + param2);
}
printMe3("hello", "world");

const countMe = function () {
  console.log("printing");
};
countMe();
const countMe2 = function (a, b) {
  console.log(a + b);
};
countMe2(5, 10);

function x(a, b) {
  return a + b;
}
console.log(x(4, 5));

let y = function (a, b) {
  return a * b;
};
console.log(y(4, 5));

function calc(a, b) {
  let c = 2 * (a + b);
  return c;
}
console.log(calc(4, 5));
console.log(calc(10, 20));
function calc(a, b = 0) {
  let c = 2 * (a + b);
  return c;
}
console.log(calc(4));

//rest parameters
function collectThings(x, ...y) {
  console.log(x);
  console.log(y);
}
collectThings(1, 2, 3, 5);
