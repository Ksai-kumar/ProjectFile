// Export the interface and import it in other files
export interface IEmployee {
    name: string;
    id: number;
    salary: number;
    deportment : String;

    getAnnualSalary(): number;

}