import range from './range.js'
import promiseWithReslove from './promiseWithReslove.js'
import match from './match.js'

const all = {
	print: console.log,
	range,
	promiseWithReslove,
	match
}

// 动态注册到globalThis
const mountAll = () => {
	for (const key in all) {
		globalThis[key] = all[key]
	}
}

export { range, promiseWithReslove, mountAll }
export default all
