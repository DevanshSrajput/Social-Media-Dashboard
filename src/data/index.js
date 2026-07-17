import * as twitterData from './twitter'
import * as instagramData from './instagram'
import * as linkedinData from './linkedin'

export const twitter = twitterData
export const instagram = instagramData
export const linkedin = linkedinData

export const PLATFORMS = {
  twitter: twitterData.config,
  instagram: instagramData.config,
  linkedin: linkedinData.config
}
