import raw from '../content/projects.json'
import { cleanUrls } from './safeUrl'
import { links } from './profile'

const content = cleanUrls(raw)

export const projects = (content.projects ?? []).map((p) => ({
  features: [],
  tech: [],
  repo: '',
  live: '',
  ...p,
  story: { problem: '', idea: '', solution: '', learned: '', ...p.story },
}))

// repo defaults to github.com/<you>/<name>
export const workbench = (content.workbench ?? []).map((w) => ({
  ...w,
  repo: w.repo || `${links.github}/${w.name}`,
}))
