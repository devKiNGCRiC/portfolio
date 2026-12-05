import raw from '../content/map.json'
import { cleanUrls } from './safeUrl'

const content = cleanUrls(raw)

export const mapPins = content.pins ?? []
export const mapDots = content.dots ?? []
