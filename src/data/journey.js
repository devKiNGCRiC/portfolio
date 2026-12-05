import raw from '../content/journey.json'
import { cleanUrls } from './safeUrl'

const content = cleanUrls(raw)

export const timeline = content.timeline ?? []
export const education = content.education ?? []
