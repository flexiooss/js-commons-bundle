/* global runTest */
import {TestCase} from '@flexio-oss/code-altimeter-js'
import {EventListenerConfigBuilder} from '../js/EventListenerConfigBuilder.js'
import {EventListenerConfig} from '../js/EventListenerConfig.js'

const assert = require('assert')

export class TestEventListenerConfigBuilder extends TestCase {
  testListenBuildsConfigWithDefaults() {
    const eventSymbol = Symbol('EVENT_2')
    const config = EventListenerConfigBuilder.listen('EVENT_1', eventSymbol).build()

    assert.ok(config instanceof EventListenerConfig)
    assert.deepStrictEqual([...config.events()], ['EVENT_1', eventSymbol])
    assert.strictEqual(config.active(), true)
    assert.strictEqual(config.once(), false)
    assert.strictEqual(config.async(), false)
    assert.strictEqual(config.guard(), null)
    assert.strictEqual(config.onRemoveCallback(), null)
    assert.strictEqual(config.callback()(), true)
  }

  testBuilderOptionsAreCarriedToConfig() {
    const callback = payload => payload
    const guard = () => false
    const onRemove = () => null
    const config = EventListenerConfigBuilder.listen('EVENT_1')
      .callback(callback)
      .guard(guard)
      .onRemoveCallback(onRemove)
      .once()
      .disabled()
      .async()
      .build()

    assert.strictEqual(config.callback(), callback)
    assert.strictEqual(config.guard(), guard)
    assert.strictEqual(config.onRemoveCallback(), onRemove)
    assert.strictEqual(config.once(), true)
    assert.strictEqual(config.active(), false)
    assert.strictEqual(config.async(), true)
  }

  testWithersReturnNewFrozenConfig() {
    const config = EventListenerConfigBuilder.listen('EVENT_1').once().build()
    const callback = () => false
    const inactive = config.withActive(false)
    const withCallback = config.withCallback(callback)

    assert.ok(Object.isFrozen(config))
    assert.notStrictEqual(inactive, config)
    assert.strictEqual(config.active(), true)
    assert.strictEqual(inactive.active(), false)
    assert.strictEqual(inactive.once(), true)
    assert.strictEqual(withCallback.callback(), callback)
    assert.strictEqual(withCallback.once(), true)
  }

  testBuildWithoutEventsThrows() {
    assert.throws(() => new EventListenerConfigBuilder().build())
  }

  testNonFunctionCallbackThrows() {
    assert.throws(() => EventListenerConfigBuilder.listen('EVENT_1').callback('not a function').build())
  }
}

runTest(TestEventListenerConfigBuilder)
