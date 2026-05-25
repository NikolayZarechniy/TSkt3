import { Warrior, Wizard, Archer } from "./TypeUnit";

export class FrostWarrior extends Warrior {
    constructor(public slowdown: number = 20) {
        super(14);
    }
    public getDescription(): string {
        return `Морозный воин, базовый урон ${this.baseDamage} с замедлением от эффекта заморозки ${this.slowdown}%`;
    }
}

export class FrostWizard extends Wizard {
    constructor(public slowdown: number = 40) {
        super(18);
    }
    public getDescription(): string {
        return `Морозный маг, базовый урон ${this.baseDamage} с замедлением от эффекта заморозки ${this.slowdown}%`;
    }
}

export class FrostArcher extends Archer {
    constructor(public slowdown: number = 30) {
        super(11);
    }
    public getDescription(): string {
        return `Морозный лучник, базовый урон ${this.baseDamage} с замедлением от эффекта заморозки ${this.slowdown}%`;
    }
}