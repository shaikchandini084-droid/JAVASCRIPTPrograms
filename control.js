//if statement
let age = 20;
if( age >= 18) {
    console.log("you are eligible");
}
//if else statement
let num = 45;
if (num >= 56) {
    console.log("ur eliguble to take pension");
} else {
    console.log("ur not elgible to take pension");
}

//ifelse ladder
let marks = 85;
if (marks >100 && marks > 90)
{
    console.log("A")
} else (marks >89 && marks > 70)
{
    console.log("A")
}  if(marks >69 && marks > 50)
{
    console.log("B")
}
else if(marks >49 && marks > 30)
{
    console.log("c")
}
else (marks >29 && marks > 0)
{
    console.log("Fail")
}

//nested if statement
let mark = 40;
if (marks >= 40)
{
    if (marks>= 80) {
        console.log("distinction");
    } else {
        console.log("pass");
    }
} else {
    console.log("Fail");
}


// switch
let month = 5;
switch (month) {
    case 2:
    case 3:
    case 4:
        case 5:
            console.log("Summer");
            break;

            case 6:
                case 7:
                    case 8:
                        case 9:
                            console.log("Rainy");
                            break;
                            case 10:
                                case 11:
                                    case 12:
                                        case 1:
                                            console.log("Winter");
                                            default:
                                                console.log("Invalid value");



}

let grade = "A";
let A;
let B;
let C;
let D;
switch(grade) {
    case A:
        console.log("excellent");
        break;
        case B:
            console.log("Good");
            break;
            case C:
                console.log("Average");
                break;
                case D:
                    console.log("fail");
                    break;
                    default:
                        console.log("Invalid value");
                        break;
}



// for 
for (let i =,1;;)
// while
let i = 1;
while (i<5) {
    console.log(i);
    i++;
}

//dowhile
let pin;
do {
    pin = Number(prompt("enter a number"));
} while (pin != 1234);
    console.log("access granted")