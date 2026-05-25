import { Warrior, Wizard, Archer } from "./TypeUnit";

export class FireWarrior extends Warrior {
    constructor(public fireDamage: number = 10) {
        super(15);
    }
    public getDescription(): string {
        return `Огненный воин, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}

export class FireWizard extends Wizard {
    constructor(public fireDamage: number = 15) {
        super(20);
    }
    public getDescription(): string {
        return `Огненный маг, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}

export class FireArcher extends Archer {
    constructor(public fireDamage: number = 8) {
        super(12);
    }
    public getDescription(): string {
        return `Огненный лучник, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}