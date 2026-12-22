// Type definitions for @ignis-web/tpl — hand-written, no generation step.
// Keep in sync with tpl.js; behavior is locked by type-tests/tpl.test-d.ts (make test_types).

// Widen literal types so `const score = 12; tpl.switch(score).case([12, 25], ...)` typechecks.
type Widened<T> =
  T extends boolean ? boolean :
  T extends number ? number :
  T extends string ? string :
  T;

interface SwitchCase<T> {
  case(condition: T | ReadonlyArray<T> | ((val: T) => unknown), task: unknown): this;
  default(task: unknown): this;
  get(): unknown;
  toString(): string;
}

interface IfBlock {
  else_if(condition: boolean | (() => boolean), cb: unknown): IfBlock;
  elseIf(condition: boolean | (() => boolean), cb: unknown): IfBlock;
  else(cb: unknown): IfBlock;
  toString(): string;
}

declare function forEach<Input>(
  array: ReadonlyArray<Input>,
  handler: (el: NonNullable<Input>, index: number, params?: any) => unknown,
  params?: any
): string;

declare function each<Value>(
  obj: Record<string, Value>,
  handler: (key: string, value: Value) => unknown
): string;

declare function switch_<T>(val: T): SwitchCase<Widened<T>>;

declare function func<T>(cb: () => T): T extends null | undefined ? '' : T;

declare function if_(condition: boolean | (() => boolean), if_cb: unknown): IfBlock;

declare function class_(obj: Record<string, unknown>): string;

declare const tpl: {
  forEach: typeof forEach;
  foreach: typeof forEach;
  each: typeof each;
  switch: typeof switch_;
  func: typeof func;
  if: typeof if_;
  class: typeof class_;
};

export = tpl;
