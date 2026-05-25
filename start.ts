import { UnitFactory } from "./fabrica/Fabrica";
import { FireFactory } from "./fabrica/fireFabrica";
import { FrostFactory } from "./fabrica/frostFabrica";
import { PoisonFactory } from "./fabrica/coldFabrica";
import { Unit } from "./baseClass";

function generateRandomUnits(count: number): Unit[] {
    const factories: UnitFactory[] = [
        new FireFactory(),
        new FrostFactory(),
        new PoisonFactory()
    ];
    
    const units: Unit[] = [];

    for (let i = 0; i < count; i++) {
        const randomFactory = factories[Math.floor(Math.random() * factories.length)];

        if (!randomFactory) {
        continue;
        }
        
        const unitType = Math.floor(Math.random() * 3);
        
        let unit: Unit;
        switch (unitType) {
            case 0:
                unit = randomFactory.createWarrior();
                break;
            case 1:
                unit = randomFactory.createWizard();
                break;
            case 2:
            default:
                unit = randomFactory.createArcher();
                break;
        }
        
        units.push(unit);
    }

    return units;
}

const randomUnits = generateRandomUnits(10);
randomUnits.forEach((unit, index) => {
    console.log(`${index + 1}. ${unit.getDescription()}`);
});