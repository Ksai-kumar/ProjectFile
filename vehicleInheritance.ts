class Vehicle{
    public brand: string;
    protected speed: number;
    private mode: string;
    constructor(brand: string, speed: number, mode: string) {
        this.brand = brand;
        this.speed = speed;
        this.mode = mode;

    }
start(){
    console.log(`${this.brand} is starting`)
}

stop(): void {
    console.log(`${this.brand} is stopping.`)
}

    displayDetails(): void {
        console.log(`brand: ${this.brand}`);
        console.log(`speed: ${this.speed}`);
        console.log(`mode: ${this.mode}`);
    }

}

class car extends Vehicle{
    private numDoors: number;
    constructor(brand: string, speed: number, mode: string, numDoors:number) {
        super(brand, speed, mode)
        this.numDoors = numDoors;
    }

    displayInfo(): void {
        super.displayDetails();
        console.log(`Number of Doors: ${this.numDoors}`);
    }

}

    //create an instance of the car class
    const myCar = new car("Toyato", 130, "Camry", 5);
    myCar.start();
    myCar.displayInfo();
    myCar.stop();