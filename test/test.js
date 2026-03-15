import { mountAll } from '../src/main.js'
mountAll()

for (const i of range(5, 7)) print(i)

print(range(1, 10, -2)[2])

let x = 3
match(x, {
	'x > 1': () => print('x is greater than 1'),
	2: 'two',
	3: 'three',
	_: 'other'
})
