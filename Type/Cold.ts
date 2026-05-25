import { Warrior, Wizard, Archer } from "./TypeUnit";

export class PoisonWarrior extends Warrior {
    constructor(public poisonDamage: number = 5) {
        super(13);
    }
    public getDescription(): string {
        return `Ядовитый воин, базовый урон ${this.baseDamage} с периодическим уроном от яда ${this.poisonDamage}`;
    }
}

export class PoisonWizard extends Wizard {
    constructor(public poisonDamage: number = 12) {
        super(19);
    }
    public getDescription(): string {
        return `Ядовитый маг, базовый урон ${this.baseDamage} с периодическим уроном от яда ${this.poisonDamage}`;
    }
}

export class PoisonArcher extends Archer {
    constructor(public poisonDamage: number = 7) {
        super(12);
    }
    public getDescription(): string {
        return `Ядовитый лучник, базовый урон ${this.baseDamage} с периодическим уроном от яда ${this.poisonDamage}`;
    }
}