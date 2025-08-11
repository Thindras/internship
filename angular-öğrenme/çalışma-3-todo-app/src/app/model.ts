export class Model {
    user;
    items;

    constructor() {
        this.user = 'Onur';
        this.items = [
            new TodoItem("Kahvaltı", true),
            new TodoItem("Sinema", false),
            new TodoItem("Spor", false),
            new TodoItem("Ders", false)
        ]

    }
}    

export class TodoItem {
    constructor(
        public description: string,
        public action: boolean
    ) {}
}
