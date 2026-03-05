var students = [];
// 1-Add a new student (returns void)
function addStudent(student) {
    students.push(student);
}
// 2-Calculate average grade for a student (returns number)
function calculateAvgGrade(student) {
    var sum = 0;
    for (var _i = 0, _a = student.grades; _i < _a.length; _i++) {
        var grade = _a[_i];
        sum += grade;
    }
    return sum / student.grades.length;
}
// 3-Get student status based on average grade (returns string)
function getStudentStatus(avg) {
    if (avg >= 90)
        return "Excellent";
    else if (avg >= 70)
        return "Good";
    else if (avg >= 50)
        return "Average";
    else
        return "Needs improvement";
}
var stu = { id: 1, name: "Ali", email: "ali@gmail.com", isActive: true, grades: [55, 76, 85, 96] };
addStudent(stu);
var avg = calculateAvgGrade(stu);
console.log("Ali Average grade: ".concat(avg));
console.log("Ali Grade Status: ".concat(getStudentStatus(avg)));
