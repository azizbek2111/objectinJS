  /* Object  
  JavaScript da deyarli hamma narsa Object hisoblanadi. 
  Object bu kalit (key) va qiymat (value) juftligidan tashkil topgan to'plamdir. kalitning qiymati oddiygina string, number, boolean, boshqa object va hatto funksiya ham bo'lishi mumkin.
  //Qiymati string bo'lgan object
  const name = 'Azizbek';

  //Qiymati Number bo'lgan object :
  const number = 21;

  // Qiymati boolean bo'lgan object:
  const isCorrect = true ;

  //Qiymati boshqa object bo'lgan Object :
  const car = {
  make : 'Tesla' ,
  model : 'Model X' 
  year: 2020 
  }

  //Qiymati funksiya bolgan object:
  const greeting = function () {
  return "Assalomu aleykum"
  }

  Objectni yasash usullari 3 ta 

  1. Object Literal usuli

  const book = {
  name :  'Atomic Habits',
  author: 'James Clear'
  year:  2018
  }

  2. New Kalit so'zi 

  const book = new Object() ;
  book.name = "Atomic Habits";
  book.author = "James Clear";
  book.year = 2018; 

  console.log(book) ;

  //3. Constructor orqali
    
  const Movie = function (title, director, genre, rating) {
  this.title = title;
  this.director = director;
  this.genre = genre;
  this.rating = rating;
  this.getDetails = function () {
  console.log(`${this.title} of the genre ${this.genre} has a rating of ${this.rating}. It is directed by ${this.director}.`);
  
  }
  }

  const avengers = new Movie ("Avengers : End Game" , "Joss Whedon" , "Action" , 8,4);
  const guardians = new Movie ("Guardians of the Galaxy" , "James Gunn" , "Action" , 8,4) ;

  console.log(avengers) ;
  console.log (guardians.getDetails());

  //Constructor funksiyani nomini katta harf bilan boshlash zarur. 
  */    



