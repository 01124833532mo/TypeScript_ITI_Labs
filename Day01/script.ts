
interface Student {
  id:number;
  name:string;
  email? :string;
  isActive :boolean;
  grades :number[];
}
let students: Student[] = [];


function addStudent(student: Student): void {
  students.push(student);
}
function calculateAvgGrade(student:Student):number{
  let sum=0;
  for(let grade of student.grades){
    sum+=grade;
  }
  return sum/student.grades.length;
}
function getStudentStatus(avg:number):string{
    if(avg>=90) return "exellent";
    else if(avg>=70) return "good";
    else if(avg>=50)return "average";
    else     return "Needs improvement";
}

let stu:Student={id:1,name:"mohamed",email:"mohamed@gmail.com",isActive:true,grades:[55,76,85,96]};
addStudent(stu);
let avg=calculateAvgGrade(stu);
console.log(`mohamed Average grade: ${avg}`);
console.log(`mohamed Grade Status: ${getStudentStatus(avg)}`);