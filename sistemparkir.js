class ParkingSpot {
    #isOccupied;

    constructor() {
        this.#isOccupied = false;
    }

    occupy() {
        if (!this.#isOccupied) {
            this.#isOccupied = true;
        }
    }

    vacate() {
        if (this.#isOccupied) {
            this.#isOccupied = false;
        }
    }

    isOccupied() {
        return this.#isOccupied;
    }
}

class ElectricParkingSpot extends ParkingSpot {
    occupy(carType) {
        if (carType !== "electric") {
            console.log("Only electric cars allowed");
            return;
        }
        super.occupy();
    }
}

const spot = new ParkingSpot();
spot.occupy();
console.log(spot.isOccupied()); 
spot.vacate();
console.log(spot.isOccupied());

const eSpot = new ElectricParkingSpot();
eSpot.occupy("gasoline"); 
console.log(eSpot.isOccupied()); 