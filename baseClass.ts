export abstract class Unit {
    constructor(
        public name: string,
        public baseDamage: number
    ) {}

    public abstract getDescription(): string;
}