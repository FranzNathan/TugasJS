class Payment {
    #amount;

    constructor(amount) {
        this.#amount = amount;
    }

    get amount() {
        return this.#amount;
    }

    process() {
        console.log(`Memproses pembayaran sebesar ${this.#amount}`);
    }
}

class CreditCardPayment extends Payment {
    process() {
        console.log(`Memproses pembayaran kartu kredit sebesar ${this.amount}`);
    }
}

const bayar = new Payment(50000);
bayar.process(); 

const ccBayar = new CreditCardPayment(75000);
ccBayar.process();