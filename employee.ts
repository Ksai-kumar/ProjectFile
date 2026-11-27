export class Employee {
    // non static members of the class
    private name : string;
    private salary : number;
    public id : number;
    protected deportment: string;

    // static members of the class
    static companyName: string= "Quest logic";
    constructor(name:string, salary: number, id: number, deportment: string) {
        this.name = name;
        this.salary = salary;
        this.id =id;
        this.deportment = deportment;

    }

    public getName(): string{
        return this.name;
    }
    public getSalary(): number{
        return this.salary;
    }
    public getId(): number{
        return this.id;
    }
    public getDeportment(): string {
        return this.deportment;
    }
    displayInf(): void{
        console.log("Emplayee ID:", this.id);
        console.log(`Name: ${this.name}`);
        console.log(`Salary: ${this.salary}`);
        console.log(`Deportment : ${this.deportment}`);

    }
}