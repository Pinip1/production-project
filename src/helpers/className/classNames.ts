type Mods = Record<string, string | boolean>

export const ClassNames = (cls: string, mods: Mods, additional: string[]) => {
    return [
        cls,
        ...Object.entries(mods)
        .filter(([_, value]) => value)
        .map(([className]) => className),
        additional
    ].join(" ");
}