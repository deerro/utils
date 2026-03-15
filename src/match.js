export default function match(x, cases) {
	for (const [key, val] of Object.entries(cases)) {
		if (key === '_' || x === key) return val
	}
}
