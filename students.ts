// default export and import class
export default class Student {
    private name: string;
    private age: number;

    constructor(name: string, age: number) {
        this.name=name;
        this.age=age;
    }

    displayinfo():void {
        console.log(`Student Name: ${this.name}`);
        console.log(`Student Age: ${this.age}`)
    }
}