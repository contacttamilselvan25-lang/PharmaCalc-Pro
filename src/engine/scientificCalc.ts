export type AngleMode = 'DEG' | 'RAD';

export interface SciContext {
  angleMode: AngleMode;
  ans: number;
}

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' };

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
  r: 8.314462618, // Gas constant J/(mol*K)
  na: 6.02214076e23, // Avogadro constant
  f: 96485.33212, // Faraday constant C/mol
};

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('Factorial requires a non-negative integer.');
  }
  if (n > 170) {
    throw new Error('Factorial overflow (max 170!).');
  }
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const s = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi');

  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      while (i < s.length && /[0-9.]/.test(s[i])) {
        numStr += s[i++];
      }
      if (i < s.length && (s[i] === 'e' || s[i] === 'E')) {
        const next = s[i + 1];
        if (next && (/[0-9]/.test(next) || ((next === '+' || next === '-') && s[i + 2] && /[0-9]/.test(s[i + 2])))) {
          numStr += s[i++];
          if (s[i] === '+' || s[i] === '-') numStr += s[i++];
          while (i < s.length && /[0-9]/.test(s[i])) numStr += s[i++];
        }
      }
      const val = Number(numStr);
      if (!Number.isFinite(val)) throw new Error(`Invalid number: ${numStr}`);
      tokens.push({ type: 'num', value: val });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let ident = '';
      while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) {
        ident += s[i++];
      }
      tokens.push({ type: 'ident', value: ident.toLowerCase() });
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }
    if ('+-*/^%!'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    throw new Error(`Unexpected character: ${ch}`);
  }
  return tokens;
}

export function evaluateScientificExpression(expr: string, ctx: SciContext): number {
  const trimmed = expr.trim();
  if (!trimmed) throw new Error('Enter an expression to evaluate.');

  const tokens = tokenize(trimmed);
  let pos = 0;

  const peek = (): Token | undefined => tokens[pos];
  const consume = (): Token => tokens[pos++];

  const toRad = (x: number) => (ctx.angleMode === 'DEG' ? (x * Math.PI) / 180 : x);
  const fromRad = (x: number) => (ctx.angleMode === 'DEG' ? (x * 180) / Math.PI : x);

  function parseExpression(): number {
    let left = parseTerm();
    while (peek()?.type === 'op' && (peek() as { type: 'op'; value: string }).value.match(/^[+-]$/)) {
      const op = (consume() as { type: 'op'; value: string }).value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parsePower();
    while (true) {
      const t = peek();
      if (t?.type === 'op' && (t.value === '*' || t.value === '/')) {
        consume();
        const right = parsePower();
        if (t.value === '/') {
          if (right === 0) throw new Error('Division by zero.');
          left /= right;
        } else {
          left *= right;
        }
      } else if (t?.type === 'lparen' || t?.type === 'ident') {
        // Implicit multiplication e.g. 2pi or 2(3+4)
        left *= parsePower();
      } else {
        break;
      }
    }
    return left;
  }

  function parsePower(): number {
    const base = parseUnary();
    const t = peek();
    if (t?.type === 'op' && t.value === '^') {
      consume();
      const exp = parsePower(); // right-associative
      const res = Math.pow(base, exp);
      if (!Number.isFinite(res)) throw new Error('Result is undefined or overflows.');
      return res;
    }
    return base;
  }

  function parseUnary(): number {
    const t = peek();
    if (t?.type === 'op' && (t.value === '+' || t.value === '-')) {
      consume();
      const val = parseUnary();
      return t.value === '-' ? -val : val;
    }
    return parsePostfix();
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (peek()?.type === 'op') {
      const op = (peek() as { type: 'op'; value: string }).value;
      if (op === '!') {
        consume();
        val = factorial(val);
      } else if (op === '%') {
        consume();
        val = val / 100;
      } else {
        break;
      }
    }
    return val;
  }

  function parsePrimary(): number {
    const t = peek();
    if (!t) throw new Error('Unexpected end of expression.');
    if (t.type === 'num') {
      consume();
      return t.value;
    }
    if (t.type === 'lparen') {
      consume();
      const val = parseExpression();
      const close = peek();
      if (!close || close.type !== 'rparen') throw new Error('Missing closing parenthesis.');
      consume();
      return val;
    }
    if (t.type === 'ident') {
      consume();
      const name = t.value;
      if (peek()?.type === 'lparen') {
        consume();
        const arg = parseExpression();
        const close = peek();
        if (!close || close.type !== 'rparen') throw new Error(`Missing closing parenthesis after ${name}(...).`);
        consume();
        return applyFunction(name, arg);
      }
      if (name === 'ans') return ctx.ans;
      if (name in CONSTANTS) return CONSTANTS[name];
      throw new Error(`Unknown constant or function: ${name}`);
    }
    throw new Error('Invalid syntax in expression.');
  }

  function applyFunction(fn: string, x: number): number {
    switch (fn) {
      case 'sin':
        return Math.sin(toRad(x));
      case 'cos':
        return Math.cos(toRad(x));
      case 'tan': {
        const rad = toRad(x);
        if (Math.abs(Math.cos(rad)) < 1e-12) throw new Error('Tangent undefined at 90° / π/2.');
        return Math.tan(rad);
      }
      case 'asin':
        if (x < -1 || x > 1) throw new Error('asin domain is [-1, 1].');
        return fromRad(Math.asin(x));
      case 'acos':
        if (x < -1 || x > 1) throw new Error('acos domain is [-1, 1].');
        return fromRad(Math.acos(x));
      case 'atan':
        return fromRad(Math.atan(x));
      case 'log':
      case 'log10':
        if (x <= 0) throw new Error('log10 requires a positive argument (> 0).');
        return Math.log10(x);
      case 'ln':
        if (x <= 0) throw new Error('ln requires a positive argument (> 0).');
        return Math.log(x);
      case 'exp': {
        const res = Math.exp(x);
        if (!Number.isFinite(res)) throw new Error('Exponential overflow.');
        return res;
      }
      case 'sqrt':
        if (x < 0) throw new Error('Square root requires a non-negative argument (>= 0).');
        return Math.sqrt(x);
      case 'cbrt':
        return Math.cbrt(x);
      case 'abs':
        return Math.abs(x);
      case 'pow10':
        return Math.pow(10, x);
      default:
        throw new Error(`Unsupported function: ${fn}`);
    }
  }

  const result = parseExpression();
  if (pos < tokens.length) {
    throw new Error('Unexpected trailing tokens in expression.');
  }
  if (!Number.isFinite(result)) {
    throw new Error('Calculation resulted in non-finite value.');
  }
  return result;
}
