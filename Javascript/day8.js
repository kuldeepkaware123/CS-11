// let student1 = "vivek"
// let student2 = "diksha"
// let student3 = "chandu"

let students = []
let list = document.querySelector("#list");


function addname(){
    let inputname = document.querySelector("input").value
    students.push(inputname)
    printname();
    document.querySelector("input").value = ""

}

function removename(){
    students.shift()
    printname();
}

function printname(){
    list.innerHTML = ""
    students.forEach(a =>{
          list.innerHTML += ` <li> ${a} </li>`
    });

}

printname()



// console.log(students[2]);


// push pop ushift shift

// students.pop()
// students.push("chahat")
// students.shift()
// students.unshift("chandu")

// console.log(students);