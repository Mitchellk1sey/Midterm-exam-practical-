cars = [
    {
        CarName: "Corvette c5",
        CarColor: "Red",
        Price: "20,000$",
    },
    {
        CarName: "Audi R8", 
        CarColor: "blue", 
        price: "180,000$",
    }, 
    {
        CarName: "Honda Accord 2016",
        CarColor: "White", 
        price: "15,000", 
    }, 
    {
        CarName: "Ford Ranger 2001", 
        CarColor: "La mans blue",
        price: "8,000$",
    },
    {
        CarName: "Jeep Wrangler 2019",
        CarColor: "black", 
        price: "27,000$", 
    }, 
    {
        CarName: "tesla model x", 
        CarColor: "orange", 
        price: "34,000$",
    },
]
function act() {
    let action = document.querySelector("#choice").value; 
    let CarInQuestion; 
    switch (action) {
        case "C": 
            createACar(); 
            break; 
        case "R": 
            readACar();
            break; 
        case "U": 
            CarInQuestion = findACar();
            alert(CarInQuestion);
            console.log(CarInQuestion);
            updateACar(CarInQuestion);
            break; 
        case "D": 
            CarInQuestion = findACar();
            deleteACar(CarInQuestion);
            break;
    }
}
function createACar() {
    setCarInfor(null);
    const name = prompt("Car Name?");
    const color = prompt("Car color?");
    const price = prompt("Car price?");
    cars.push ({
        carName: name, 
        CarColor: color, 
        price: parseFloat(price),
    });
    listCars();
}

function readACar() {
    const name = prompt("Enter the car you want to read about: ");
    const index = parseInt(number) - 1; 
    const car = cars[index]; 
    if (car) {
        alert(`Car: ${car.carName} Car color: ${car.carColor} Car price: ${car.price}`);
    }
    else {
        alert("Car doens't exist!!!");
    }
}
function updateACar() {
    const number = prompt("Enter the car name to update: ");
    const index = parseInt(number) - 1; 
    const car = cars[index];
    if (car) {
        car.carColor = prompt("New color: ", car.carColor);
        car.price = prompt("New price: ", car.price);
        listCars(); 
    } else {
        alert("Car dones't exist!!!")
    }
}
function deleteCar() {
    const name = prompt("Enter the car name you want to delete: ");
    const index = prompt("")
}