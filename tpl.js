'use strict';

/**
* Methods for template html
* @module 'nodejs/my/tpl.js'
*/
/** @namespace */
const tpl = module.exports;


/**
 * tpl.foreach: for arrays
 * @param  {Array}   array:
 * @param  {Function} handler:
 * @param  {Any}   params:
 * @return {String}
 */
tpl.forEach = tpl.foreach = function (array, handler, params) {
  var res = '';
  for (var i = 0, l = array.length; i < l; i++) {
    var el = array[i];
    if (el == null) {
      continue;
    }
    res += _out(handler(el, i, params));
  }
  return res;
};




/**
 * tpl.each: for objects
 * @example
 * tpl.each({ 1: 'Hello', 'string': 2 }, function(key, value) {
 *   console.log(key, value);
 * });
 * @param  {Object}   obj
 * @param  {Function} cb(key, value)
 * @return {String}
 */
tpl.each = function (obj, handler) {
  var res = '';
  var keys = Object.keys(obj);
  for (var i = 0, l = keys.length; i < l; i++) {
    var key = keys[i];
    res += _out(handler(key, obj[key]));
  }
  return res;
};





/**
 * tpl.switch
 * @example
 * var res = tpl.switch(3).case(1, function () {
 *   return '<p>1</p>';
 * }).case(2, function () {
 *   return '<p>2</p>';
 * }).default(function () {
 *  return '<p>other</p>';
 * }).get();
 * @param  {Any} val
 * @return {String}
 */
tpl.switch = function (val) {
  return new Switch_case(val);
};

class Switch_case {
  /**
   * constructor
   * @param  {Any} val [description]
   */
  constructor(val) {
    this._list = [];
    this._val = val;
  }

  /**
   * case
   * @param  {Any | Array<Any> | function(Any): boolean} condition - value, list of candidates or predicate;
   *   a list is always membership (case(5) === case([5])), so to match an array value itself use a predicate
   * @param  {function(): Any | Any} task
   * @return {Switch_case}
   */
  case(condition, task) {
    this._list.push([ condition, task ]);
    return this;
  }

  /**
   * default
   * @param  {function(): Any | Any} default_task:
   * @return {Switch_case}
   */
  default(default_task) {
    this._default_task = default_task;
    return this;
  }

  /**
   * get
   * @return {Any}
   */
  get() {
    for (var i = 0, l = this._list.length; i < l; i++) {
      var els = this._list[i];
      if (_match(els[0], this._val)) {
        return _render(els[1]);
      }
    }
    return _render(this._default_task);
  }

  toString() {
    return String(this.get());
  }
}

/**
 * tpl.func: call function and return value
 * @example
 * tpl.func(() => {
 *   if (true) {
 *     return '/';
 *   } else {
 *     return '/some'
 *   }
 * });
 * @param  {Function} cb
 * @return {Any}
 */
tpl.func = function (cb) {
  return _render(cb);
};


/**
 * if
 * @param  {function(): boolean | boolean} condition
 * @param  {function(): string | string} if_cb - cb for if
 * @return {object} renderable object with toString()
*/
tpl.if = function(condition, if_cb) {
  var else_cb;
  var list_else_if = [];
  // TODO: rewrite to Class
  var obj = {

    /**
     * else_if - optional method
     * @param  {function():boolean}   condition
     * @param  {function(): string | string} cb
     * @return {obj}
     */
    else_if(condition, cb) {
      list_else_if.push({ condition, cb });
      return obj;
    },

    /**
     * else - optional method
     * @param  {function():string} cb
     * @return {obj} return self
     */
    else: (cb) => {
      else_cb = cb;
      return obj;
    },
    toString() {
      var cond = (typeof condition === 'function') ? condition() : condition;
      if (Boolean(cond)) {
        return String(_render(if_cb));
      }
      for (var i = 0, l = list_else_if.length; i < l; i++) {
        var el = list_else_if[i];
        var else_if_cond = (typeof el.condition === 'function') ? el.condition() : el.condition;
        if (Boolean(else_if_cond)) {
          return String(_render(el.cb));
        }
      }
      return String(_render(else_cb));
    },
  };

  obj.elseIf = obj.else_if;
  return obj;
};


/**
 * _out: normalize result of handler, keep falsy values like 0 or false
 * @param  {Any} val
 * @return {Any}
 */
function _out(val) {
  return (val === undefined || val === null) ? '' : val;
}


/**
 * _render: call cb if it is function, then normalize result
 * @param  {function(): Any | Any} cb
 * @return {Any}
 */
function _render(cb) {
  return _out(typeof cb === 'function' ? cb() : cb);
}


/**
 * _match: switch .case condition: value, list of values or predicate
 * @param  {Any | Array<Any> | function(Any): boolean} condition
 * @param  {Any} val
 * @return {boolean}
 */
function _match(condition, val) {
  if (typeof condition === 'function') {
    return Boolean(condition(val));
  }
  return new Set(Array.isArray(condition) ? condition : [ condition ]).has(val);
}


/**
 * tpl.class: join active css classes into class attribute
 * @param  {Object} obj - map of class name => condition
 * @return {String}
 */
tpl.class = function (obj) {
  var res = [];

  var keys = Object.keys(obj);
  for (var i = 0, l = keys.length; i < l; i++) {
    var class_name = keys[i];
    if (obj[class_name]) {
      res.push(class_name);
    }
  }

  if (!res.length) {
    return '';
  }
  return 'class="' + res.join(' ').replace(/&/g, '\x26amp;').replace(/"/g, '\x26quot;') + '"';
};
