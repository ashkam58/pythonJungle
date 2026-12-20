/* What each challenge must really do. Key: lesson id | difficulty (or "base").
   cases: the first one is shown to the student; the others change a starting
   value or an input, so a hard-coded answer does not pass.
   tests: Python expressions that must be true after the program has run. */
export interface Case { inputs?: string[]; set?: Record<string, string>; out?: string | RegExp; }
export interface Check { cases: Case[]; tests?: string[]; compare?: 'numbers' | 'shape'; }

const prints = (out: string | RegExp, more: Partial<Check> = {}): Check => ({ cases: [{ out }], ...more });
const has = (...tests: string[]): Check => ({ cases: [{}], tests });
const lines = (...parts: (string | number)[]) => parts.join('\n');

const price: Case[] = [
  { out: '$10' }, { set: { age: '3' }, out: 'Free' }, { set: { age: '5' }, out: '$10' }, { set: { age: '18' }, out: '$10' }, { set: { age: '30' }, out: '$20' }
];

export const CHECKS: Record<string, Check> = {
  'syntax-typing|Easy': prints(lines('jungle ready', 'no typos, no drama')),
  'syntax-typing|Medium': prints('indented line is part of the block'),
  'syntax-typing|Hard': prints(lines('Asha', 'Asha from River')),
  'print-input|base': prints('Hello Python Snake'),
  'print-input|Easy': prints('Hello Explorer!'),
  'print-input|Medium': { cases: [{ inputs: ['Zoe'], out: 'Welcome, Zoe' }, { inputs: ['Kai'], out: 'Welcome, Kai' }] },
  'print-input|Hard': { cases: [{ inputs: ['map'], out: 'MAP MAP MAP' }, { inputs: ['key'], out: 'KEY KEY KEY' }] },
  'variables|base': prints('10', { tests: ['bananas == 10'] }),
  'variables|Easy': prints(lines(10, 'Luna'), { tests: ['bananas == 10', 'name == "Luna"'] }),
  'variables|Medium': prints('5', { tests: ['water == 5'] }),
  'variables|Hard': prints('We have 13 meters left', { tests: ['rope == 13'] }),
  'numbers-ops|base': prints('205', { tests: ['total_minutes == 205'] }),
  'numbers-ops|Easy': prints('12', { tests: ['total == 12'] }),
  'numbers-ops|Medium': prints(lines(360, 0.36), { compare: 'numbers' }),
  'numbers-ops|Hard': prints(lines('Minutes: 166', 'Seconds: 40')),
  'strings-basics|base': prints('Hello Python'),
  'strings-basics|Easy': prints('6'),
  'strings-basics|Medium': prints('River Stone'),
  'strings-basics|Hard': prints(lines('PYTHON JUNGLE', 'python')),
  'string-operators|base': prints('PYTHON PYTHON PYTHON PYTHON'),
  'string-operators|Easy': prints('tiger roar'),
  'string-operators|Medium': prints('jump jump jump jump jump'),
  'string-operators|Hard': prints('The python swings across 8 trees'),
  'repetition-drills|Easy': prints(lines('practice', 'practice', 'practice')),
  'repetition-drills|Medium': prints(lines(1, 2, 5)),
  'repetition-drills|Hard': prints(/^[^\n]*\b4\b[^\n]*\n[^\n]*\b10\b[^\n]*$/, { tests: ['coins == 10'] }),
  'if-basics|base': { cases: [{ out: 'Big' }, { set: { x: '3' }, out: '' }] },
  'nesting-chaining|base': { cases: [{ out: 'B' }, { set: { score: '95' }, out: 'A' }, { set: { score: '40' }, out: 'C' }] },
  'pattern-matching|base': { cases: [{ out: 'roar' }, { set: { animal: "'snake'" }, out: 'hiss' }, { set: { animal: "'cat'" }, out: 'silent' }] },
  'cond-practice|base': { cases: price },
  'cond-practice|Easy': { cases: [{ out: 'Free' }, { set: { age: '9' }, out: 'Pay' }] },
  'cond-practice|Medium': { cases: price },
  'cond-practice|Hard': { cases: [{ out: '$5' }, { set: { day: "'Monday'" }, out: '$10' }, { set: { age: '3' }, out: 'Free' }, { set: { age: '30' }, out: '$20' }] },
  'cond-practice-2|base': { cases: [{ out: 'Access Denied' }, { set: { attempt: "'OpenSesame'" }, out: 'Access Granted' }, { set: { attempt: "'SesameOpen'" }, out: 'Close but wrong!' }] },
  'cond-practice-2|Easy': { cases: [{ out: 'Access Granted' }, { set: { attempt: "'banana'" }, out: /^(?!.*Granted)/s }] },
  'cond-practice-2|Medium': { cases: [{ out: /^Close/ }, { set: { attempt: "'OpenSesame'" }, out: 'Access Granted' }, { set: { attempt: "'banana'" }, out: /Denied$/ }] },
  'cond-practice-2|Hard': { cases: [{ out: 'User level low' }, { set: { is_admin: 'True' }, out: 'Access Granted' }, { set: { attempt: "'banana'" }, out: 'Wrong' }] },
  'for-loop|base': prints(lines(0, 1, 2, 3, 4)),
  'common-scripts|base': prints('55'),
  'break-continue|base': prints(lines(1, 2, 3, 4)),
  'nested-loops|base': prints(/^(?=[\s\S]*\n)(?:\s*\*){6}\s*$/),
  'loop-practice-easy|base': prints(lines(...Array(5).fill('Jump!'))),
  'loop-practice-medium|base': prints(lines(0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20)),
  'loop-practice-hard|base': prints(lines('*', '**', '***', '****'), { compare: 'shape' }),
  'loop-practice|base': prints('21'),
  'loop-practice|Easy': prints(lines(20, 21, 22, 23, 24, 25)),
  'loop-practice|Medium': prints('21'),
  'loop-practice|Hard': prints('11 13 17 19 23 29', { compare: 'numbers' }),
  'intro-lists|base': has("animals == ['snake', 'monkey']"),
  'list-methods-1|base': has("items == ['A', 'B']"),
  'list-output|base': prints("['a', 'b', 'c']"),
  'list-string-conv|base': has("parts == ['apple', 'banana', 'cherry']"),
  'list-comp|base': has('squares == [0, 1, 4, 9]'),
  'list-sort|base': has('prices == [20, 12, 5, 3]'),
  'list-practice|base': prints('15 20', { compare: 'numbers' }),
  'list-practice|Easy': prints('potion'),
  'list-practice|Medium': prints('15 20', { compare: 'numbers' }),
  'list-practice|Hard': has("any(v == ['dragonfly', 'spider'] for v in list(globals().values()) if isinstance(v, list))"),
  'funcs-no-params|base': prints('ROAR!', { tests: ['callable(roar)'] }),
  'funcs-params|base': prints('20', { tests: ['callable(double_it)'] }),
  'funcs-1|base': prints('16', { tests: ['square(7) == 49'] }),
  'funcs-2|base': has('area(5, 5) == 25', 'area(2, 3) == 6'),
  'func-practice|base': prints('16.0', { compare: 'numbers', tests: ['abs(convert_distance(5) - 8) < 0.001'] }),
  'func-practice|Easy': prints('Hi', { tests: ['callable(say_hi)'] }),
  'func-practice|Medium': has('abs(convert_distance(10) - 16) < 0.001', 'abs(convert_distance(5) - 8) < 0.001'),
  'func-practice|Hard': has("calculate_trip(6, 'walk') == 2", "calculate_trip(12, 'run') == 2"),
  'mini-project-1|base': { cases: [{ inputs: ['Left'], out: 'You found a river!' }, { inputs: ['Right'], out: 'You fell in a pit!' }, { inputs: ['Up'], out: 'Lost...' }] }
};
