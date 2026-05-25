import { UnitFactory } from "./Fabrica";
import { Warrior, Wizard, Archer } from "../Type/TypeUnit";
import { FrostWarrior, FrostWizard, FrostArcher } from "../Type/Frost";

export class FrostFactory extends UnitFactory {
    public createWarrior(): Warrior {
        return new FrostWarrior();
    }
    public createWizard(): Wizard {
        return new FrostWizard();
    }
    public createArcher(): Archer {
        return new FrostArcher();
    }
}