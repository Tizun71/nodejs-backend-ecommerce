interface GetInfoDataOptions<T extends object, K extends keyof T> {
    fields?: readonly K[]
    object?: T | null
}

export const getInfoData = <T extends object, K extends keyof T>({ fields = [], object }: GetInfoDataOptions<T, K> = {}): Partial<Pick<T, K>> => {
    if (!object) return {}
    const result: Partial<Pick<T, K>> = {}
    for (const field of fields) {
        if (field in object) result[field] = object[field]
    }
    return result
}

const buildSelectMap = <V extends 0 | 1>(select: readonly string[], value: V): Record<string, V> => Object.fromEntries(select.map((field) => [field, value]))

// ['a', 'b'] => { a: 1, b: 1 }
export const getSelectData = (select: readonly string[] = []): Record<string, 1> => buildSelectMap(select, 1)

// ['a', 'b'] => { a: 0, b: 0 }
export const unGetSelectData = (select: readonly string[] = []): Record<string, 0> => buildSelectMap(select, 0)
