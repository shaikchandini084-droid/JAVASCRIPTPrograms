
function openBMS(searchMov, searchSe,bookTic) {
    console.log("application opened");
    searchMov();
    searchSe();
    bookTic();
}
function searchMovie() {
    console.log("Movie youth selected");
}
function searchSeat() {
    console.log("Seat A45 is selected");
}
function bookTicket(){
    console.log("Ticket Booked");
}
openBMS(searchMovie,searchSeat,bookTicket)