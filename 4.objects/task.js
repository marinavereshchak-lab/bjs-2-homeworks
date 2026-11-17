function Student(name, gender, age) {
    this.name = name;
    this.gender = gender;
    this.age = age;
    this.marks = [];
}
const student1 = new Student('Marina', 'female', 25);
const student2 = new Student('Dima', 'male', 30);
const student3 = new Student('Pavel', 'male', 35);




Student.prototype.setSubject = function (subjectName) {
    this.subject = subjectName;
}
student1.setSubject('Математика');

Student.prototype.addMarks = function (...marks) {
    if (Array.isArray(this.marks)) {
        this.marks.push(...marks);
    }
}
student1.addMarks(4);
student1.addMarks(3, 3);

Student.prototype.getAverage = function () {
    if (!Array.isArray(this.marks) || this.marks.length === 0) {
        return 0;
    }
    const sum = this.marks.reduce((acc, mark) => acc + mark, 0);
    
    return sum / this.marks.length;
}


student2.addMarks(5, 5);


Student.prototype.exclude = function (reason) {
  delete this.subject;
  delete this.marks;
  this.excluded = reason;
}
student1.exclude("прогул")

