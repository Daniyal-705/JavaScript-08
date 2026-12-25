// // alert("hello")

// Q1

// let books = [
//     "math",
//     "english",
//     "physics",
//     "computer",
//     "urdu",
//     "chemistry",
//     "science",
//     "history"
// ];

// let choice = prompt(
//     "Choose an Option:\n" +
//     "1. Issue Book\n" +
//     "2. Return Book\n" +
//     "3. Search Book\n" +
//     "4. Show All Books"
// );


// if (choice == "1") {

//     let bookName = prompt("Enter book name to issue:");

//     let index = books.indexOf(bookName);

//     if (index !== -1) {
//         books.splice(index, 1);
//         alert("Book Issued Successfully");
//     }
//     else {
//         alert("Book Not Available");
//     }

// }


// else if (choice == "2") {

//     let bookName = prompt("Enter book name to return:");

//     if (bookName !== null && bookName.trim() !== "") {
//         books.push(bookName);
//         alert("Book Returned Successfully");
//     }
//     else {
//         alert("Invalid Book Name!");
//     }

// }


// else if (choice == "3") {

//     let bookName = prompt("Enter book name to search:");

//     if (books.includes(bookName)) {
//         alert("Book Found!");
//     }
//     else {
//         alert("Book Not Found!");
//     }

// }

// else if (choice == "4") {

//     let allBooks = "";

//     for (let i = 0; i < books.length; i++) {
//         allBooks += (i + 1) + ". " + books[i] + "\n";
//     }

//     alert("Available Books:\n" + allBooks);

// }

// else {
//     alert("Invalid Option!");
// }














// Q2


let number = Math.floor(Math.random() * 20) + 1;

let attempts = 0;
let guess = 0;

for (let i = 1; i <= 5; i++) {

    guess = Number(prompt("Guess a number between 1 to 20"));

    attempts++;

    if (guess === number) {
        alert("Congratulations! You Won.");
        break;
    }
    else {
        alert("Wrong Guess!");
    }

}

if (guess !== number) {
    alert("Better Luck Next Time.");
}

alert("Correct Number: " + number);
alert("Attempts Used: " + attempts);













// Q3





// let availableSeats = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let bookedSeats = [];

// let choice = prompt(
//     "Choose an Option:\n" +
//     "1. Book Seat\n" +
//     "2. Cancel Booking\n" +
//     "3. Show Available Seats"
// );


// if (choice == "1") {

//     let seatNumber = Number(prompt("Enter seat number:"));

//     let index = availableSeats.indexOf(seatNumber);

//     if (index !== -1) {

//         availableSeats.splice(index, 1);

//         bookedSeats.push(seatNumber);

//         alert("Seat Booked Successfully!");

//     }
//     else {
//         alert("Seat Already Booked.");
//     }

//     alert(
//         "Available Seats: " + availableSeats +
//         "\nBooked Seats: " + bookedSeats
//     );

// }


// else if (choice == "2") {

//     let seatNumber = Number(prompt("Enter seat number to cancel:"));

//     let index = bookedSeats.indexOf(seatNumber);

//     if (index !== -1) {

//         bookedSeats.splice(index, 1);

//         availableSeats.push(seatNumber);

//         alert("Booking Cancelled Successfully!");

//     }
//     else {
//         alert("Seat is not booked!");
//     }

//     alert(
//         "Available Seats: " + availableSeats +
//         "\nBooked Seats: " + bookedSeats
//     );

// }


// else if (choice == "3") {

//     alert(
//         "Available Seats: " + availableSeats +
//         "\nBooked Seats: " + bookedSeats
//     );

// }

// else {
//     alert("Invalid Option!");
// }
