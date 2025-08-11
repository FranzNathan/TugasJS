class Account {
    #balance;

    constructor(initialBalance = 0) {
        this.#balance = initialBalance >= 0 ? initialBalance : 0;
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }

    withdraw(amount) {
        if (amount > 0 && this.#balance - amount >= 0) {
            this.#balance -= amount;
        }
    }

    getBalance() {
        return this.#balance;
    }
}

class SavingsAccount extends Account {
    withdraw(amount) {
        const currentBalance = this.getBalance();
        if (amount > 0 && amount <= currentBalance * 0.5) {
            super.withdraw(amount);
        }
    }
}

const acc = new Account(1000);
acc.deposit(500);
acc.withdraw(200);
console.log(acc.getBalance());

const savAcc = new SavingsAccount(1000);
savAcc.withdraw(600); 
savAcc.withdraw(400); 
console.log(savAcc.getBalance()); 