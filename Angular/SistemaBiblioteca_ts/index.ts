import {Library} from './Library';
import type {Book} from './Book';


const myBiblioteca = new Library();

const book1: Book = {
    title: "La divina comedia",
    author: "Dante Alligheri",
    year: 1321
}

const book2: Book = {
    title: "100 años de soledad",
    author: "Gabo",
    year: 1967
}

const book3: Book = {
    title: "La metamorfosis",
    author: "Franz Kafka",
    year: 1915
}

myBiblioteca.addBook(book1);
myBiblioteca.addBook(book2);
myBiblioteca.addBook(book3);


function searchAndShow(titulo: string){
    const book = myBiblioteca.findBook(titulo);
    if (book){
        console.log(`Encontraste el libro ${book.title} de ${book.author}`)
    } else {
        console.log("No se encuentra en la biblioteca")
    }
}


searchAndShow("La metamorfosis");
searchAndShow("La divina comedia");
searchAndShow("100 años de soledad");