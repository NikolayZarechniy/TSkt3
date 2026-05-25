import { Warrior, Wizard, Archer } from "../Type/TypeUnit";

export abstract class UnitFactory {
    public abstract createWarrior(): Warrior;
    public abstract createWizard(): Wizard;
    public abstract createArcher(): Archer;
}