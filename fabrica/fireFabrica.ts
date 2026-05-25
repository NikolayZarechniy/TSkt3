import { UnitFactory } from "./Fabrica";
import { Warrior, Wizard, Archer } from "../Type/TypeUnit";
import { FireWarrior, FireWizard, FireArcher } from "../Type/Fire";

export class FireFactory extends UnitFactory {
    public createWarrior(): Warrior {
        return new FireWarrior();
    }
    public createWizard(): Wizard {
        return new FireWizard();
    }
    public createArcher(): Archer {
        return new FireArcher();
    }
}