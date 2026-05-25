import { UnitFactory } from "./Fabrica";
import { Warrior, Wizard, Archer } from "../Type/TypeUnit";
import { PoisonWarrior, PoisonWizard, PoisonArcher } from "../Type/Cold";

export class PoisonFactory extends UnitFactory {
    public createWarrior(): Warrior {
        return new PoisonWarrior();
    }
    public createWizard(): Wizard {
        return new PoisonWizard();
    }
    public createArcher(): Archer {
        return new PoisonArcher();
    }
}