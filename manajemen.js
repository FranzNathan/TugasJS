class Employee {
    #workingHours;

    constructor() {
        this.#workingHours = 0;
    }

    logHours(hours) {
        if (hours > 0) {
            this.#workingHours += hours;
        }
    }

    getWorkingHours() {
        return this.#workingHours;
    }
}

class RemoteEmployee extends Employee {
    logHours(hours) {
        if (hours > 8) {
            console.log("Exceeded daily work limit");
            return;
        }
        super.logHours(hours);
    }
}

const emp = new Employee();
emp.logHours(5);
emp.logHours(4);
console.log(emp.getWorkingHours()); 

const remoteEmp = new RemoteEmployee();
remoteEmp.logHours(7); 
remoteEmp.logHours(9); 
console.log(remoteEmp.getWorkingHours()); 