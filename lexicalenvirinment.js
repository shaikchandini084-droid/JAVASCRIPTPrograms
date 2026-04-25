
let a = 10;

function outerFunction() {
  let b = 20;

  function innerFunction() {
    if (true) {
      let c = 30;
      console.log(a); // Accesses global variable "a"
      console.log(b); // Accesses outer function's variable "b"
      console.log(c); // Accesses its own variable "c"
    }
  }

  innerFunction();
}

outerFunction();