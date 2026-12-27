import {collision} from './core.js'
import {traversable} from './terrain22.js'
export const valid=(x,z)=>traversable(x,z,collision)
