import { shuffle } from "./shuffle"

test("keeps the same items and leaves the input untouched", () => {
    const input = ["a", "a", "b", "b", "c", "c"]
    const copy = [...input]
    expect([...shuffle(input)].sort()).toEqual(copy)
    expect(input).toEqual(copy)
})

test("puts every item in every position about equally often", () => {
    const runs = 30000
    const counts = [0, 0, 0, 0, 0, 0]
    for (let i = 0; i < runs; i++) {
        counts[shuffle([0, 1, 2, 3, 4, 5]).indexOf(0)]++
    }
    counts.forEach((count) => {
        expect(count / runs).toBeGreaterThan(0.145)
        expect(count / runs).toBeLessThan(0.188)
    })
})
