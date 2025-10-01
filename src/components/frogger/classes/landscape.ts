class Landscape {
    movable: boolean;
  
    constructor(movable: boolean) {
      this.movable = movable;
    }
  }
  
export class Obstacle extends Landscape {
    color: string;

    constructor(color: string, movable: boolean) {
        super(movable);
        this.color = color;
    }

    changeColor(newColor: string): void {
        this.color = newColor;
    }

    describe(): string {
        return `This obstacle is ${this.color} and it is ${this.movable ? "movable" : "immovable"}.`;
    }
}