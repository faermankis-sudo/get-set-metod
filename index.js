// class Cars{
// constructor(newmarka, newmodele, newage, newcolor,  price = 1000000){
// this.type = "Седан"
// this.marka = newmarka
// this.modele = newmodele
// this.age = newage 
// this.color = newcolor
// this.price = newprice

// }
//    get markaInfo(){
//     return this.marka
//    }
//    set markaInfo(value){
//     this.marka = value
//    }
//    set priceInfo(value){
//     this.price = value

//    }


// }

// let cars = new Cars("Bmw", "m5", "2009", "blue")
// cars.markaInfo = "mercedes"
// console.log(cars.markaInfo);



class Student{
    constructor(name, lastName, group){
        this.name = name 
        this.lastName = lastName 
        this.group = group
    }

    set nameInfo (newName){
        if(newName.length >18){
          return  alert ("Слишком короткое имя")
        }

        this.name = newName
    }

}



let student = new Student("Maga", "Magaev", 25)
student.name = "Чан"
console.log(student);







