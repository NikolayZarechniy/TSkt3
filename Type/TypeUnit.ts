import { Unit } from "../baseClass";

export abstract class Warrior extends Unit {
    constructor(baseDamage: number = 15) {
        super("Воин", baseDamage);
    }
}

export abstract class Wizard extends Unit {
    constructor(baseDamage: number = 20) {
        super("Маг", baseDamage);
    }
}

export abstract class Archer extends Unit {
    constructor(baseDamage: number = 12) {
        super("Лучник", baseDamage);
    }
}