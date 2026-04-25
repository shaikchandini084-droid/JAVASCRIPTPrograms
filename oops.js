let student = {
    name : "Abhi",
    age : 23,
    cgpa:8.9,
    study:function() {
        console.log(student.name,"study ");
    } ,

    sleep:function() {
     console.log("Student sleep");
    }
}
console.log(student.name);
console.log(student.age);
console.log(student.cgpa);
student.study();
student.sleep();

class student1 {
    sname = "chandu";
    sage = 22;
    study() {
        console.log("student studies");
    }
}
const s = new student1();
console.log(sname);
console.log(sage)
sstudy();