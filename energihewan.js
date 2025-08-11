class Animal {
    #energy = 0;
    constructor(energy) {
        this.#energy = Math.max(0, Math.min(energy, 100));
    }

    eat(amount) {
        this.#energy = Math.min(this.#energy + amount, 100);
        console.log(`Energi setelah makan: ${this.#energy}`);
    }

    sleep(time) {
        this.#energy = Math.min(this.#energy + time * 10, 100);
        console.log(`Energi setelah tidur: ${this.#energy}`);
    }

    getEnergy() {
        return this.#energy;
    }
}

class Dog extends Animal {
    eat(amount) {
        super.eat(amount * 2);
    }
}

const dog = new Dog(30);
dog.eat(10);   
dog.sleep(3);   
console.log(`Energi dog: ${dog.getEnergy()}`);