interface Quest {
    name: string,
    eorzeadb: string,
    level: number,
    giver: string,
    location: string,
    unlocks: Item[],
    rewards: Item[],
    category: string,
    pos: number,
    id?: string,
}

interface Item {
    name: string,
    eorzeadb: string,
    img: string,
    amount?: number,
    option?: boolean
}

interface Category {
    "title": string,
    "sub": Record<string, string>
}

interface DataInterface {
    categories: Record<string, Category>,
    quests: Quest[]
}
