// Every outbound project URL lives here — and only here — so moving the
// projects onto subdomains of genelee.dev is a one-file change.
//
//   live  the canonical public URL of the deployed app (null: none). Every
//         live URL carries ?lang=en so the app opens in English; sites
//         without that override simply ignore it.
//   membersOnly  the live URL is a sign-in wall with no public page; the
//         URL is kept here but no Live button is rendered, so a recruiter
//         never lands on a login form
//   repo  the main public repository (null: private / confidential)
//   extraRepos  further public repositories, e.g. a split front end
//
// Components never hardcode a project URL; they read `projectLinks[slug]`.
// A `null` renders no button at all, so nothing on the site can 404.

import type { ProjectSlug } from './projects'

export interface RepoLink {
  /** Short label, e.g. "Front end". Shown next to the GitHub button. */
  label: string
  url: string
}

export interface ProjectLinks {
  live: string | null
  membersOnly?: boolean
  repo: string | null
  extraRepos?: RepoLink[]
}

/** Canonical site origin. Also hardcoded in index.html's meta tags (static HTML cannot import it). */
export const SITE_URL = 'https://genelee.dev'

const GH = 'https://github.com/GeneCLee6'

export const projectLinks: Record<ProjectSlug, ProjectLinks> = {
  // Commercial team project: private codebase; the product site is public.
  oncallops: { live: 'https://oncallops.com.au/', repo: null },
  wearcast: {
    live: 'https://wearcast.genelee.dev/?lang=en',
    repo: `${GH}/WearCast`,
  },
  careermate: {
    live: 'https://careermate.genelee.dev/?lang=en',
    // The AI work (Claude integration, eval harness) is in the backend repo,
    // so that is the primary link.
    repo: `${GH}/CareerMate-BE`,
    extraRepos: [{ label: 'Front end', url: `${GH}/CareerMate-FE` }],
  },
  bridgehall: {
    // Members-only: every route except /login needs a club account, so
    // there is no public page to link to yet.
    live: 'https://bridgehall.genelee.dev/login?lang=en',
    repo: `${GH}/TKU-BridgeHall`,
  },
  tripfolio: {
    live: 'https://tripfolio.genelee.dev/?lang=en',
    repo: `${GH}/Tripfolio`,
  },
  arcade: {
    live: 'https://arcade.genelee.dev/?lang=en',
    repo: `${GH}/TKU-Arcade`,
  },
  bridgetable: {
    // The public About page — playing needs an approved club account.
    live: 'https://bridgetable.genelee.dev/about?lang=en',
    repo: `${GH}/TKU-BridgeTable`,
  },
  longtalk: {
    live: 'https://longtalk.genelee.dev/?lang=en',
    repo: `${GH}/LongTalk`,
  },
}
