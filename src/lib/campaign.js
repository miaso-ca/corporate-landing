// Christmas variant switch: only the ad URL `?campaign=xmas` turns it on,
// so the default site is untouched. Remembered for the tab session so a
// reload or an in-page jump keeps the same variant. The tag goes to the
// utm_content slot (setCampaign), never utm_campaign, so real ad
// attribution is not overwritten.
import { setCampaign } from './utm.js'

const KEY = 'miaso_campaign'

function detect() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('campaign')
    if (fromUrl === 'xmas') sessionStorage.setItem(KEY, 'xmas')
    return sessionStorage.getItem(KEY) === 'xmas'
  } catch {
    return false
  }
}

export const isXmas = detect()

if (isXmas) setCampaign('xmas-offer')
