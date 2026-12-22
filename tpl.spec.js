'use strict';

const assert = require('assert');
const tpl = require('./tpl.js');


describe('tpl.js', function () {

  it('tpl.forEach', function () {
    var list = [10, 12, 24];
    var str = tpl.forEach(list, function (el, i, params) {
      return '<p>' + (el + params[i]) + '</p>';
    }, list);
    assert.ok(
      str === '<p>20</p><p>24</p><p>48</p>',
      'incorrect string => ' + str
    );
  });

  it('tpl.each', function () {
    var obj = { k: 10, k1: 12, k2: 24 };
    var str = tpl.each(obj, function (key, value) {
      return '<p>' + (value + obj[key]) + '</p>';
    });
    assert.ok(
      str === '<p>20</p><p>24</p><p>48</p>',
      'incorrect string => ' + str
    );

    var with_nulls = tpl.each({ a: 1, b: null, c: undefined, d: 0 }, function (key, value) {
      return key + '=' + value;
    });
    assert.ok(
      with_nulls === 'a=1b=nullc=undefinedd=0',
      'each must pass null/undefined values to handler, got => ' + with_nulls
    );
  });

  // it('tpl.style', function () {
  //   var ar = ['margin-top:2px 3 auto 0;', 'border-radius:2px solod red'];
  //   assert.ok(
  //     tpl.style(ar) === '"' + ar.join('') + '"',
  //     'incorrect tpl.style'
  //   );
  //   assert.ok(
  //     tpl.style(ar, true) === 'style="' + ar.join('') + '"',
  //     'incorrect tpl.style'
  //   );
  // });

  test.each([
    [100, '<div><span>100===100</span></div>'],
    [12, '<div><span>12===12</span></div>'],
    [1000, '<div><span>Default:1000</span></div>'],
  ])('.switch: static', (score, expected) => {
    const html = `
    <div>
      ${tpl
        .switch(score)
          .case(12, `<span>${score} === 12</span>`)
          .case(100, `<span>${score} === 100 </span>`)
          .default(() => `<span>Default: ${score}</span>`)
      }
    </div>
    `;
    expect(html.replace(/\s+/g, '')).toBe(expected);
  });


  test.each([
    [1, '<div><p>1</p></div>'],
    [2, '<div><p>2</p></div>'],
    [100, '<div><p>other</p></div>'],
  ])('.switch: dynamic', (variable, expected) => {
    const html = `
    <div>
      ${tpl
        .switch(variable)
          .case(1, () => '<p>1</p>')
          .case(2, () => '<p>2</p>')
          .default(() => '<p>other</p>')
      }
    </div>
    `;
    expect(html.replace(/\s+/g, '')).toBe(expected);
  });

  test.each([
    [1, '<div><p>1or2</p></div>'],
    [3, '<div><p>3</p></div>'],
    [100, '<div><p>other</p></div>'],
  ])('.switch: case array, static', (variable, expected) => {
    const html = `
    <div>
      ${tpl
        .switch(variable)
          .case([1,2], '<p>1 or 2</p>')
          .case(3, '<p>3</p>')
          .default('<p>other</p>')
      }
    </div>
    `;
    expect(html.replace(/\s+/g, '')).toBe(expected);
  });

  test.each([
    [1, '<div><p>1or2</p></div>'],
    [3, '<div><p>3</p></div>'],
    [100, '<div><p>other</p></div>'],
  ])('.switch: case array, dynamic', (variable, expected) => {
    const html = `
    <div>
      ${tpl
        .switch(variable)
          .case([1,2], () => '<p>1 or 2</p>')
          .case(3, () => '<p>3</p>')
          .default(() => '<p>other</p>')
      }
    </div>
    `;
    expect(html.replace(/\s+/g, '')).toBe(expected);
  });

  it('tpl.if', function () {
    const func_if_elseif_else = function (variable) {
      return tpl.if(() => variable === 'if', () => 'if')
        .else_if(() => variable === 'else if', () => 'else if')
        .else(() => 'else')
        + '';
    };

    assert.ok(
      func_if_elseif_else('if') === 'if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if_elseif_else('else if') === 'else if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if_elseif_else() === 'else',
      'incorrect tpl.if'
    );


    const func_if = function (variable) {
      return tpl.if(() => variable === 'if', () => 'if')
        + '';
    };

    assert.ok(
      func_if('if') === 'if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if() === '',
      'incorrect tpl.if'
    );


    const func_if_else = function (variable) {
      return tpl.if(() => variable === 'if', () => 'if').else(() => 'else')
        + '';
    };

    assert.ok(
      func_if_else('if') === 'if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if_else() === 'else',
      'incorrect tpl.if'
    );


    const func_if_elseif_else_static = function (variable) {
      return tpl.if(variable === 'if', () => 'if')
        .else_if(variable === 'else if', () => 'else if')
        .else(() => 'else')
        + '';
    };

    assert.ok(
      func_if_elseif_else_static('if') === 'if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if_elseif_else_static('else if') === 'else if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if_elseif_else_static() === 'else',
      'incorrect tpl.if'
    );

    const func_if_elseif_else_static_2 = function (variable) {
      return tpl.if(variable === 'if', 'if')
        .else_if(variable === 'else if', 'else if')
        .else('else')
        + '';
    };

    assert.ok(
      func_if_elseif_else_static_2('if') === 'if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if_elseif_else_static_2('else if') === 'else if',
      'incorrect tpl.if'
    );

    assert.ok(
      func_if_elseif_else_static_2() === 'else',
      'incorrect tpl.if'
    );
  });


  it('tpl.if: elseIf alias', function () {
    assert.ok(
      tpl.if(false, 'a').elseIf(true, 'b').else('c') + '' === 'b',
      'elseIf must behave as else_if'
    );
    assert.ok(
      tpl.if(false, 'a').elseIf(() => true, () => 'b').else(() => 'c') + '' === 'b',
      'elseIf must accept condition and cb functions'
    );
  });


  it('tpl.class', function () {
    assert.ok(
      tpl.class({ test: true, abc: true }) === 'class="test abc"',
      'incorrect tpl.class'
    );

    assert.ok(
      tpl.class({ test: true, abc: false }) === 'class="test"',
      'single class must be quoted'
    );

    assert.ok(
      tpl.class({ 'a" onclick="x': true, b: true }) === 'class="a\x26quot; onclick=\x26quot;x b"',
      'quotes in class names must be escaped'
    );

    assert.ok(
      tpl.class({}) === '',
      'no classes => empty string'
    );
  });

  it('tpl.if: re-evaluates condition on every render', function () {
    var flag = true;
    var el = tpl.if(() => flag, () => 'yes').else(() => 'no');
    assert.ok(el + '' === 'yes', 'first render');
    flag = false;
    assert.ok(el + '' === 'no', 'second render must not use cached condition');
  });

  it('tpl.if: undefined result renders empty', function () {
    assert.ok(
      tpl.if(true, () => undefined) + '' === '',
      'if_cb returning undefined'
    );
    assert.ok(
      tpl.each({ a: 1 }, () => undefined) === '',
      'each handler returning undefined'
    );
    assert.ok(
      tpl.if(false, 'a').else(() => undefined) + '' === '',
      'else cb returning undefined'
    );
  });

  it('tpl.if: else_if accepts static non-string value', function () {
    assert.ok(
      tpl.if(false, 'a').else_if(true, 1).else('e') + '' === '1',
      'static number cb'
    );
    assert.ok(
      tpl.if(false, 'a').else_if(true, false).else('e') + '' === 'false',
      'static false cb must not fall through to else'
    );
  });

  it('tpl.forEach: keeps falsy results, skips nullish elements', function () {
    var str = tpl.forEach([0, false, null, undefined, NaN], function (el) {
      return String(el);
    });
    assert.ok(
      str === '0falseNaN',
      'null/undefined must be skipped, got => ' + str
    );
    var zero = tpl.forEach([1], function () {
      return 0;
    });
    assert.ok(zero === '0', 'handler result 0 must be kept, got ' + zero);
  });

  it('tpl.switch: keeps falsy result', function () {
    assert.ok(
      tpl.switch(1).case(1, () => 0).get() === 0,
      'get() must keep 0'
    );
    assert.ok(
      tpl.switch(1).case(1, () => 0) + '' === '0',
      'render must keep 0'
    );
  });

  it('tpl.switch: predicate condition, NaN and list with NaN', function () {
    assert.ok(
      tpl.switch(5).case(() => true, 'hit').default('miss') + '' === 'hit',
      'predicate condition'
    );
    assert.ok(
      tpl.switch(5).case((v) => v > 3, 'hit').default('miss') + '' === 'hit',
      'predicate condition receives value'
    );
    assert.ok(
      tpl.switch(NaN).case(NaN, 'hit').default('miss') + '' === 'hit',
      'NaN must match NaN'
    );
    assert.ok(
      tpl.switch(NaN).case([NaN], 'hit').default('miss') + '' === 'hit',
      'NaN must match NaN in list'
    );
    assert.ok(
      tpl.switch(5).case(() => false, 'hit').default('miss') + '' === 'miss',
      'predicate returning false'
    );
  });

  it('tpl.func: keeps falsy result', function () {
    assert.ok(tpl.func(() => 0) === 0, 'result 0 must be kept');
    assert.ok(tpl.func(() => undefined) === '', 'undefined => empty string');
  });

});


