import {isArrowFunction, isFunction, isNull, TypeCheck} from '../../../assert/index.js'

export class BaseException extends Error {
  /**
   * @type {?number}
   */
  #code
  /**
   * @type {Date}
   */
  #date
  /**
   * @type {?Error|*}
   */
  #cause

  /**
   * @param {?string|function():string} [message=null]
   * @param {?number} [code=null]
   * @param {?Error|*} [cause=null]
   * @param {...*} params
   */
  constructor(message = null, code = null, cause = null, ...params) {
    // No native `cause` option: its own property would hide the cause() method, which toJSON() calls
    super(...params)
    if (isArrowFunction(message)) {
      message = message.call(null)
    }
    this.message = TypeCheck.assertIsStringOrNull(message) || ''
    this.#cause = cause
    this.#code = TypeCheck.assertIsNumberOrNull(code)
    this.#date = new Date()
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    } else {
      this.stack = new Error().stack || '';
    }
  }

  /**
   * @return {string}
   */
  get name() {
    return `[${this.constructor.name}] ${this.toString()}`
  }

  /**
   * @return {?number}
   */
  code() {
    return this.#code
  }

  /**
   * @return {?Error|*}
   */
  cause() {
    return this.#cause
  }

  /**
   * @return {Date}
   */
  date() {
    return this.#date
  }

  /**
   * @return {string}
   */
  toString() {
    return ` ${this.realName()} --- ${!isNull(this.code()) ? '[' + this.code() + '] ' : ''} ${this.message} `
  }

  /**
   * @abstract
   * @return {string}
   */
  realName() {
    throw new Error('realName() should be override at:' + this.name)
  }

  /**
   * @return {string}
   */
  getTrace() {
    return ('stack' in this) ? this.stack : ''
  }

  /**
   * JSON.stringify gives `{}` for a native error, whose properties are not enumerable.
   * @return {?Error|*}
   */
  #causeToJSON() {
    const cause = this.cause()
    if (cause instanceof Error && !isFunction(cause.toJSON)) {
      return {name: cause.name, message: cause.message, trace: cause.stack ?? ''}
    }
    return cause
  }

  /**
   * @return {{date, realName: string, trace: string, name: string, message: string}}
   */
  toJSON() {
    return {
      date: this.date(),
      code: this.code(),
      cause: this.#causeToJSON(),
      realName: this.realName(),
      name: this.name,
      message: this.toString(),
      trace: this.getTrace()
    }
  }
}