import { pipe } from "fp-ts/function";
import type { Task } from "fp-ts/Task";
import { map } from "fp-ts/Task";

type UserInfo = {
	id: number;
	name: string;
};

const fetchUser: Task<UserInfo> = () =>
	Promise.resolve({ id: 1, name: "Alice" });

describe("Async Chaining", () => {
	test("#1", async () => {
		const userPipe = await pipe(
			fetchUser,
			map((user) => ({ ...user, name: user.name.toUpperCase() })),
		);

		const user = await userPipe();

		expect(user).toEqual({ id: 1, name: "ALICE" });
	});
});
