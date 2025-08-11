export class Model {
    items: TodoItem[];

    constructor() {
        this.items = [
            new TodoItem("BREAKFAST", true),
            new TodoItem("CINEMA", false),
            new TodoItem("SPORT", false),
            new TodoItem("HOMEWORK", false)
        ]

    }
}    

export class TodoItem {
    constructor(
        public description: string,
        public action: boolean
    ) {}
}
