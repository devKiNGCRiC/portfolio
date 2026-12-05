import raw from '../content/skills.json'
import { cleanUrls } from './safeUrl'

const content = cleanUrls(raw)

// { comfortable: { label, note }, learning: {...}, exploring: {...} }
export const levels = Object.fromEntries((content.levels ?? []).map(({ id, ...rest }) => [id, rest]))
export const skillGroups = content.groups ?? []
