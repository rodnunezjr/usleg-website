import settings from '../content/settings.json'
import homeContent from '../content/home.json'
import aboutContent from '../content/about.json'
import chaptersContent from '../content/chapters.json'
import conferenceContent from '../content/conference.json'
import optionalContent from '../content/optional.json'

export const site = settings
export const contact = settings.contact
export const externalLinks = settings.externalLinks
export const navItems = settings.nav.filter((item) => item.show)

export const home = homeContent
export const about = aboutContent
export const chaptersPage = chaptersContent
export const chapters = chaptersContent.chapters
export const conference = conferenceContent
export const optional = optionalContent

export const chapterOptions = [
  ...chapters.map((chapter) => chapter.name),
  'Other',
]
