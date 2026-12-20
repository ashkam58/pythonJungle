/* Runs the student's Python in the browser and checks what it really does.
   Python itself (Pyodide) loads in a worker the first time RUN is pressed,
   so a loop that never ends can be stopped without freezing the page. */
import { CHECKS, Case, Check } from './checks';

const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';
const TIME_LIMIT = 6000;

const HARNESS = `
import io, sys, traceback
class NeedInput(BaseException):
    pass
def run_student(code, inputs, tests):
    waiting, out, scope = list(inputs), io.StringIO(), {"__name__": "__main__"}
    result = {"error": "", "need": None, "tests": []}
    def ask(prompt=""):
        if not waiting:
            result["need"] = str(prompt)
            raise NeedInput()
        return waiting.pop(0)
    scope["input"] = ask
    screen, sys.stdout = sys.stdout, out
    try:
        exec(compile(code, "your_code.py", "exec"), scope)
    except NeedInput:
        pass
    except SyntaxError as e:
        result["error"] = f"{type(e).__name__} on line {e.lineno}: {e.msg}"
    except BaseException as e:
        lines = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "your_code.py"]
        result["error"] = f"{type(e).__name__} on line {lines[-1] if lines else '?'}: {e}"
    result["out"] = out.getvalue()
    if not result["error"] and result["need"] is None:
        for t in tests:
            try:
                result["tests"].append(bool(eval(t, scope)))
            except BaseException:
                result["tests"].append(False)
    sys.stdout = screen
    return result
`;

const WORKER = `
importScripts('${PYODIDE}pyodide.js');
const ready = loadPyodide({ indexURL: '${PYODIDE}' }).then(py => { py.runPython(${JSON.stringify(HARNESS)}); return py; });
ready.then(() => postMessage({ ready: true }), e => postMessage({ failed: String(e) }));
onmessage = async e => {
  const py = await ready, run = py.globals.get('run_student');
  const inputs = py.toPy(e.data.inputs), tests = py.toPy(e.data.tests);
  const result = run(e.data.code, inputs, tests);
  postMessage({ result: result.toJs({ dict_converter: Object.fromEntries }) });
};
`;

interface RunResult { out: string; error: string; need: string | null; tests: boolean[]; }

let worker: Worker | null = null;
let ready: Promise<void> | null = null;

function start(): Promise<void> {
  if (ready) return ready;
  const url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }));
  worker = new Worker(url);
  ready = new Promise<void>((resolve, reject) => {
    worker!.onmessage = e => (e.data.ready ? resolve() : reject(new Error(e.data.failed)));
    worker!.onerror = () => reject(new Error('Python did not load'));
  });
  ready.catch(stop);
  return ready;
}
function stop() { worker?.terminate(); worker = null; ready = null; }

async function run(code: string, inputs: string[], tests: string[]): Promise<RunResult> {
  await start();
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      stop();
      resolve({ out: '', need: null, tests: [], error: 'Your program never stopped, so I stopped it. Check that your loop can end.' });
    }, TIME_LIMIT);
    worker!.onmessage = e => { clearTimeout(timer); resolve(e.data.result); };
    worker!.postMessage({ code, inputs, tests });
  });
}

const tidy = (text: string) => text.split('\n').map(line => line.trimEnd()).join('\n').trimEnd();

function matches(result: RunResult, c: Case, check: Check): boolean {
  const out = tidy(result.out);
  if (result.tests.some(ok => !ok)) return false;
  if (c.out === undefined) return true;
  if (c.out instanceof RegExp) return c.out.test(out);
  if (check.compare === 'numbers') return (out.match(/-?\d+(\.\d+)?/g) || []).join() === (c.out.match(/-?\d+(\.\d+)?/g) || []).join();
  if (check.compare === 'shape') return out.replace(/[^\S\n]/g, '') === c.out;
  return out === c.out;
}

export interface Verdict { passed: boolean; output: string; feedback: string; }

export async function checkCode(key: string, code: string, expected: string): Promise<Verdict> {
  const check: Check = CHECKS[key] || { cases: [{}] };
  let shown = '';
  for (let i = 0; i < check.cases.length; i++) {
    const c = check.cases[i];
    let program = code;
    for (const [name, value] of Object.entries(c.set || {})) {
      const line = new RegExp(`^(${name}\\s*=\\s*).*$`, 'm');
      if (!line.test(program)) return { passed: false, output: shown, feedback: `Keep the line that sets ${name}, so your code can be tried with other values.` };
      program = program.replace(line, (_all, start) => start + value);
    }
    const inputs = [...(c.inputs || [])];
    let result = await run(program, inputs, check.tests || []);
    while (result.need != null && inputs.length < 20) {
      const answer = c.inputs ? null : window.prompt(result.need || 'Type your answer');
      if (answer === null) return { passed: false, output: shown || result.out, feedback: 'Your program asked for more answers than this challenge needs.' };
      inputs.push(answer);
      result = await run(program, inputs, check.tests || []);
    }
    if (i === 0) shown = result.out;
    const when = c.inputs ? ` when the answer is ${c.inputs.join(', ')}` : c.set ? ` when ${Object.entries(c.set).map(([n, v]) => `${n} = ${v}`).join(' and ')}` : '';
    if (result.error) return { passed: false, output: i ? shown : result.out, feedback: result.error };
    if (!matches(result, c, check)) {
      const want = typeof c.out === 'string' && i > 0 ? (c.out ? `it should print: ${c.out}` : 'it should print nothing') : expected;
      return { passed: false, output: shown, feedback: i ? `Good start! Now check what happens${when}: ${want}` : `Your code ran. Not quite there yet. Goal: ${expected}` };
    }
  }
  return { passed: true, output: shown, feedback: 'Correct! Your code does exactly what the challenge asked.' };
}
