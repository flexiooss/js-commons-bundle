/* global runTest */
import {TestCase} from '@flexio-oss/code-altimeter-js'
import {BaseException} from '../js/BaseException.js'

const assert = require('assert')

class MyException extends BaseException {
  realName() {
    return 'MyException'
  }
}

export class TestBaseException extends TestCase {
  testToString() {
    assert.strictEqual(new MyException('test', 12).toString(), ' MyException --- [12]  test ')
    assert.strictEqual(new MyException('test').toString(), ' MyException ---  test ')
    assert.strictEqual(new MyException().message, '')
  }

  testMessageFromArrowFunction() {
    assert.strictEqual(new MyException(() => 'lazy').message, 'lazy')
  }

  testInvalidArgumentsThrow() {
    assert.throws(() => new MyException(12))
    assert.throws(() => new MyException('test', '12'))
  }

  testThrownExceptionKeepsItsType() {
    assert.throws(
      () => {
        throw new MyException('test', 12)
      },
      error => error instanceof MyException && error instanceof Error && error.code() === 12
    )
  }

  testCause() {
    const cause = new MyException('1', 12)
    const error = new MyException('2', 13, cause)

    assert.strictEqual(error.cause(), cause)
    assert.strictEqual(error.code(), 13)
    assert.strictEqual(new MyException('3').cause(), null)
  }

  testToJSON() {
    const cause = new MyException('1', 12)
    const json = new MyException('2', 13, cause).toJSON()

    assert.strictEqual(json.realName, 'MyException')
    assert.strictEqual(json.code, 13)
    assert.strictEqual(json.cause, cause)
    assert.strictEqual(json.message, ' MyException --- [13]  2 ')
    assert.ok(json.date instanceof Date)
    assert.strictEqual(typeof json.trace, 'string')
    assert.doesNotThrow(() => JSON.stringify(json))
  }

  testRealNameMustBeOverridden() {
    assert.throws(() => new BaseException('test').toString())
  }
}

runTest(TestBaseException)
