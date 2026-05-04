import type {Book} from './Book';


export class Library{
 
    private books: Book[]

    constructor() {
        this.books = []
    }

    addBook(book: Book): void{
    this.books.push(book);
    console.log(`Libro ${book.title} añadido exitosamente`)
}

findBook(title: string): Book | undefined{
    return this.books.find(book => book.title.trim().toLowerCase() === title.trim().toLowerCase()); //Aqui defino los parametros, trim es para que se elimine espacios que quizas el usuario ingreso en la consola, y toLowerCase es para poner el texto en minuscula a la hora de comparar en ese metodo, y los === es para que el titulo que se busque cumpla con estos parametros
}

borrowBook(title: string): void{
    const foundBook = this.findBook(title);

    if (foundBook){
        this.books = this.books.filter(b => b !== foundBook);
        console.log(`Se ha prestado el libro ${foundBook.title}`);
    } else{
        console.log("No se ha encontrado el libro o no esta disponible")
    }
}

returnBook(title: string): Book | undefined{
    const bookReturn = this.findBook(title);

    if (bookReturn){

        this.books.push(bookReturn);
        console.log(`Se ha devuelto el libro ${bookReturn.title}`)
        return bookReturn
    } else {
        console.log("Ese libro no pertenece a la biblioteca")
        return undefined;
    }
}
}

