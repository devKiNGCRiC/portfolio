/*
  Content now lives in /src/content/*.json and is editable from /admin.
  These modules just read the JSON and fill in sensible defaults.
*/
import raw from '../content/site.json'
import { cleanUrls } from './safeUrl'

const site = cleanUrls(raw)

export { site }
export const profile = site.profile
export const links = site.links
export const openSourceGoals = site.openSourceGoals ?? []
