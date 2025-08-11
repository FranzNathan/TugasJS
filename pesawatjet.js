class Airplane {
    #altitude;

    constructor(initialAltitude = 0) {
        this.#altitude = Math.max(0, Math.min(initialAltitude, 12000));
    }

    ascend(meters) {
        if (meters > 0) {
            this.#altitude = Math.min(this.#altitude + meters, 12000);
        }
    }

    descend(meters) {
        if (meters > 0) {
            this.#altitude = Math.max(this.#altitude - meters, 0);
        }
    }

    getAltitude() {
        return this.#altitude;
    }
}

class Jet extends Airplane {
    ascend(meters) {
        if (meters > 0) {
            super.ascend(meters * 2);
        }
    }
}


const plane = new Airplane(1000);
plane.ascend(500);
plane.descend(300);
console.log(plane.getAltitude()); 

const jet = new Jet(1000);
jet.ascend(500); 
console.log(jet.getAltitude()); 
jet.ascend(7000); 
console.log(jet.getAltitude()); 