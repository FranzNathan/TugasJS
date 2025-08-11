class Vehicle {
    #speed;

    constructor(initialSpeed = 0) {
        this.#speed = Math.max(0, Math.min(initialSpeed, 180));
    }

    accelerate(amount) {
        if (amount > 0) {
            this.#speed = Math.min(this.#speed + amount, 180);
        }
    }

    brake(amount) {
        if (amount > 0) {
            this.#speed = Math.max(this.#speed - amount, 0);
        }
    }

    getSpeed() {
        return this.#speed;
    }
}

class Car extends Vehicle {
    accelerate(amount) {
        console.log("Car accelerating");
        super.accelerate(amount);
    }
}

const myCar = new Car(50);
myCar.accelerate(30); 
console.log(myCar.getSpeed()); 