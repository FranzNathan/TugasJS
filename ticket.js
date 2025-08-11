class Ticket {
    constructor(event, price) {
        this.event = event;
        this.price = price;
    }

    printTicket() {
        console.log(`Event: ${this.event}, Harga: ${this.price}`);
    }
}

class VIPTicket extends Ticket {
    printTicket() {
        console.log(`Event: ${this.event}, Harga: ${this.price} (VIP)`);
    }
}

const tiketBiasa = new Ticket("Konser Musik", 90000);
const tiketVIP = new VIPTicket("Konser Musik", 150000);

if (tiketBiasa.price > 100000) {
    tiketBiasa.printTicket = tiketVIP.printTicket.bind(tiketBiasa);
}
tiketBiasa.printTicket();

if (tiketVIP.price > 100000) {
    tiketVIP.printTicket();
} else {
    tiketVIP.__proto__.printTicket.call(tiketVIP);
}