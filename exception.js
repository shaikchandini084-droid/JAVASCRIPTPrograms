//try {
//let x = 30 / a;
//}
//catch(e){
//console.log("Error occured", e.message);

//}
//finally{
  //  console.log("This always executes")
//}

//throws
function checkAge(age){
    if(age < 18) {
        throw "You are under age"
    }
    return "You are allowed"
}

try {
    console.log(checkAge(10))
} catch(error) {
    console.log("error")
}
