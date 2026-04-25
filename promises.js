let P = new Promise((resolve, reject) => {
    app ="BMS"
    if (app == "BMS")
        resolve("1.Open BMS")
    else
        reject("Please install BMS as it is not found")
})
P.then((step1) => {
    console.log(step1)
    console.log("2.Search movie");
})

P.then(() => {
    console.log("3.Select seat");
})

P.then(() => {
    console.log("4.Book Ticket");
})

P.then(() => {
    console.log("5.Booked Succcesfully");
})
P.catch((e)=> {
    console.log(e);
})
.finally {
    console.log("Close BMS");
}