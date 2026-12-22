// Type tests for ../tpl.d.ts (compile-only, never executed).
// Style: Equal/Expect identity checks for inference + `@ts-expect-error` for negative
// cases. An unused `@ts-expect-error` is itself an error (TS2578), so stale negatives
// fail the build. Run: make test_types

import tpl, { forEach, each, func } from '@ignis-web/tpl';

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

function positive(): void {
  // ===== forEach =====
  const html = forEach([12, 100, 24], (el, i) => `<p>${i}: ${el}</p>`);
  type _forEach = Expect<Equal<typeof html, string>>;
  forEach([12, null, undefined], (el) => {
    type _forEachEl = Expect<Equal<typeof el, number>>;
    return el;
  });
  forEach(['a'], (el, i, params) => {
    type _forEachIndex = Expect<Equal<typeof i, number>>;
    type _forEachParams = Expect<Equal<typeof params, any>>;
    return params + el + i;
  }, { suffix: '!' });
  type _foreachAlias = Expect<Equal<typeof tpl.foreach, typeof tpl.forEach>>;
  type _namedForEach = Expect<Equal<typeof forEach, typeof tpl.forEach>>;

  // ===== each =====
  const scores = { 'Player 1': 12, 'Player 2': 100 };
  const each_html = each(scores, (name, score) => {
    type _eachKey = Expect<Equal<typeof name, string>>;
    type _eachValue = Expect<Equal<typeof score, number>>;
    return `${name}: ${score}`;
  });
  type _each = Expect<Equal<typeof each_html, string>>;

  // ===== switch =====
  const score = 12;
  const sw = tpl
    .switch(score)
    .case(12, () => `<span>Total: ${score * 2}</span>`)
    .case([12, 25], `<span>List</span>`)
    .default(() => 'other');
  const sw_str = String(sw);
  type _switchChain = Expect<Equal<typeof sw_str, string>>;
  const pred = tpl.switch(5).case((v) => {
    type _switchPred = Expect<Equal<typeof v, number>>;
    return v > 3;
  }, 'hit');
  const g = pred.get();
  type _switchGet = Expect<Equal<typeof g, unknown>>;
  const pred_str = String(pred);
  type _switchString = Expect<Equal<typeof pred_str, string>>;

  // ===== if =====
  const if_html = `${tpl
    .if(score < 0, () => `<span>Negative: ${score}</span>`)
    .else_if(score > 0 && score < 100, `<span>From 0 to 100: ${score}</span>`)
    .else(() => `<span>Default: ${score}</span>`)}`;
  type _ifHtml = Expect<Equal<typeof if_html, string>>;
  const block = tpl.if(() => true, 'a').elseIf(false, 'b').else('c');
  const block_str = String(block);
  type _ifString = Expect<Equal<typeof block_str, string>>;
  type _elseIfAlias = Expect<Equal<typeof block.elseIf, typeof block.else_if>>;

  // ===== func =====
  const n = func(() => 42);
  type _func = Expect<Equal<typeof n, number>>;
  const s = func(() => 'inline');
  type _funcStr = Expect<Equal<typeof s, string>>;

  // ===== class =====
  const cls = tpl.class({ 'login-in': true, 'login-out': false });
  type _class = Expect<Equal<typeof cls, string>>;

  // ===== default export =====
  type _keys = Expect<
    Equal<
      keyof typeof tpl,
      'forEach' | 'foreach' | 'each' | 'switch' | 'func' | 'if' | 'class'
    >
  >;
}

function negative(): void {
  // ===== forEach =====
  // @ts-expect-error data must be an array
  forEach('abc', (el) => el);
  // @ts-expect-error handler is required
  forEach([1]);
  // @ts-expect-error forEach renders a string, not a number
  const n1: number = forEach([1], (el) => el);

  // ===== each =====
  // @ts-expect-error data must be an object
  each('abc', (key, value) => `${key}${value}`);
  // @ts-expect-error each renders a string, not a number
  const n2: number = each({ a: 1 }, (key, value) => `${key}${value}`);

  // ===== switch =====
  // @ts-expect-error case condition must match the switched value type
  tpl.switch('a').case(5, 'x');
  // @ts-expect-error task is required
  tpl.switch(1).case(1);
  // @ts-expect-error get() returns unknown, not number
  const n3: number = tpl.switch(1).case(1, 1).get();

  // ===== if =====
  // @ts-expect-error condition must be boolean or a function returning boolean
  tpl.if('yes', 'a');
  // @ts-expect-error if requires a value to render
  tpl.if(true);
  // @ts-expect-error if/else_if chain returns an IfBlock, not a string
  const s1: string = tpl.if(true, 'a').else_if(false, 'b');

  // ===== func =====
  // @ts-expect-error cb must be a function
  func(42);
  // @ts-expect-error func returns the callback result type, not string
  const s2: string = func(() => 42);

  // ===== class =====
  // @ts-expect-error argument must be an object of class => condition
  tpl.class('active');
}

void positive;
void negative;
