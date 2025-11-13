import { filter, map, reduce } from "fp-ts/Array";
import { pipe } from "fp-ts/function";

describe("map", () => {
	test("#1", () => {
		const result = pipe(
			5,
			(n) => n + 1,
			(n) => n * 2,
		);

		expect(result).toBe(12);
	});

	test("#2 Array", () => {
		const result = pipe(
			[1, 2, 3, 4, 5],
			// [1, 3, 5]
			filter((n) => n % 2 === 1),
			// [2, 6, 10]
			map((n) => n * 2),
			// 18
			reduce(0, (acc, n) => acc + n),
		);

		expect(result).toBe(18);
	});
});
