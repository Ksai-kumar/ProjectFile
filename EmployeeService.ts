// import the interface from IEmployee file
import { IEmployee } from "./IEmployee";

export class EmployeeService implements IEmployee {
    name : string;
    salary : number;
    id : number;
    deportment: string;

    constructor(name:string, salary: number, id: number, deportment: string) {
        this.name = name;
        this.salary = salary;
        this.id =id;
        this.deportment = deportment;

    }

    getAnnualSalary(): number {
        return this.salary * 12;
        throw new Error("method not implement");
        
    }

}