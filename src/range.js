export default function range(...args) {
	const len = args.length
	if (len === 0) throw new Error('range() requires at least one argument')

	args.forEach(p => {
		if (!Number.isInteger(p)) throw new Error('range() requires integer arguments')
	})

	let [start, stop, step] = [0, 0, 1]
	if (len >= 3) [start, stop, step] = args
	else if (len === 2) [start, stop] = args
	else stop = args[0]
	if (step === 0) throw new Error('range() step argument must not be zero')

	const range = { start, stop, step }
	range[Symbol.iterator] = function* () {
		if (step > 0) for (let i = start; i < stop; i += step) yield i
		else for (let i = stop + step; i >= start; i += step) yield i
	}

	return new Proxy(range, {
		get(target, prop) {
			const { start, stop, step } = target
			if (prop in target) return target[prop]
			const i = parseInt(prop)
			if (!Number.isInteger(i)) throw new Error(`${prop} is not a valid index`)
			const val = (step > 0 ? start : stop) + i * step
			if (val >= stop || val < start) throw new Error(`index ${prop} out of range`)
			return val
		},
		set() {
			throw new Error('range is immutable')
		},
		deleteProperty() {
			throw new Error('range is immutable')
		}
	})
}
