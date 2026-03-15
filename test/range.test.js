import { range } from '../src/main.js'
import { test, expect } from 'vitest'

// 参数校验
test('步长不能为0', () => {
	expect(() => range(0, 10, 0)).toThrowError()
})

// 步长为负数
test('步长为负数', () => {
	expect([...range(0, 10, -1)]).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1, 0])
})

// 参数不能为空
test('参数不能为空', () => {
	expect(() => range()).toThrowError()
})

test('可迭代', () => {
	expect([...range(0, 10)]).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
})

test('下标访问', () => {
	expect(range(0, 10)[0]).toEqual(0)
})

test('下标访问超出范围', () => {
	expect(() => range(0, 10)[10]).toThrowError()
})

// 不可以修改
test('不可以修改', () => {
	expect(() => (range(0, 10)[0] = 100)).toThrowError()
})

// 可以用for of遍历
test('可以用for of遍历', () => {
	const res = []
	for (const i of range(0, 10)) res.push(i)
	expect(res).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
})
