const student = {
    name: 'John Student',
    age: 18,
    course: 'Web Development'
}

const cars = {
    1: {
        brand: 'BMW',
        model: 'M4 F82',
        year: 2019
    },
    2: {
        brand: 'Chevrolet',
        model: 'Dodge Challenger',
        year: 2012
    },
    3: {
        brand: 'BMW',
        model: 'Series 3',
        year: 2020
    }
}

const books = [
    {name: 'The Witcher', author: 'Andrzej Sapkowski', year: 1986},
    {name: 'Romeo and Juliet', author: 'Shakespeare', year: 1597},
    {name: 'A Game of Thrones', author: 'George R. R. Martin', year: 1996}
]

function printCarInformation(car) {
    console.log(`Car brand: ${car.brand}`)
    console.log(`Car model: ${car.model}`)
    console.log(`Car year: ${car.year}`)
    console.log('');
}

function printAllBookInformation(books) {
    for (const book of books) {
        console.log(`Book name: ${book.name}`)
        console.log(`Book author: ${book.author}`)
        console.log(`Book year: ${book.year}`)
        console.log('');
    }
} 

console.log(`Student name: ${student.name}`)
console.log(`Student age: ${student.age}`)
console.log(`Student course: ${student.course}`)
console.log('');
printCarInformation(cars[1])
printCarInformation(cars[2])
printCarInformation(cars[3])

printAllBookInformation(books)