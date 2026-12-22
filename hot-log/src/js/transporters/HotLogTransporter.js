import {isImplement} from '../../../../js-helpers/index.js'
import {NotOverrideException} from '../../../../assert/index.js'
import {HotLogLevel} from "../HotLogLevel.js";

export const hotLogTransporter = (Base) => {
  /**
   * @interface
   */
  return class HotLogTransporter extends Base {
    /**
     * @return {HotLogTransporter}
     */
    levelTrace() {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }

    /**
     * @return {HotLogTransporter}
     */
    levelDebug() {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }

    /**
     * @return {HotLogTransporter}
     */
    levelInfo() {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }

    /**
     * @return {HotLogTransporter}
     */
    levelWarn() {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }

    /**
     * @return {HotLogTransporter}
     */
    levelError() {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }

    /**
     * @return {HotLogTransporter}
     */
    levelFatal() {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }

    /**
     * @return {?HotLogLevel}
     */
    threshold() {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }

    /**
     * @param {Log} log
     * @param {?HotLogLevel} threshold
     * @return {Promise<void>}
     */
   async commit(log, threshold) {
      throw NotOverrideException.FROM_INTERFACE('HotLogTransporter')
    }
  }

}

const constructorString = Object.getPrototypeOf(new (hotLogTransporter((class e {
})))).constructor.toString()

/**
 * @param {HotLogTransporter} inst
 * @return {boolean}
 */
export const implementsHotLogTransporter = (inst) => {
  return isImplement(inst, constructorString)
}

