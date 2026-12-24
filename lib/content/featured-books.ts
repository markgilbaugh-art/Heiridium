export const featuredBooks = [
  {
    cover: '/images/advisory/the-maverick-imperative.webp',
    slug: 'the-maverick-imperative',
    title: 'The Maverick Imperative',
    author: 'Mark Gilbaugh',
    theme: 'Leadership',
    subtitle: 'How to See the Storm, Act with Conviction, Take People with You, and Never Lose the Heart to Serve',
    description: 'What do you do when you see trouble coming before your team does? Mark draws on his experience as a Black Hawk medevac instructor pilot and business owner to explore how to make a hard call and bring people with you.',
  },
  {
    cover: '/images/advisory/mission-first-development.webp',
    slug: 'mission-first-development',
    title: 'Mission First Development',
    author: 'Mark Gilbaugh',
    theme: 'Technology',
    subtitle: 'How AI Is Putting Business Owners in Command of Software Development',
    description: 'Start with a job that takes your team too long. Learn how to use AI to question the workflow, sketch the screens and plan what to build first. Then put AI engineers to work and check the result against the original mission.',
  },
  {
    slug: 'rebel-rob-hr',
    cover: '/images/advisory/teach-them-to-steal.webp',
    title: 'Teach Them to Steal',
    author: 'Robert Bice',
    theme: 'People',
    subtitle: 'How to Set the Standard, Build Trust, and Turn the Next Generation into Leaders',
    description: 'How do you teach a standard that everyone assumes is obvious? Robert Bice shows managers how to talk openly about punctuality, recognize theft and give new employees the confidence to speak up and lead.',
  },
]

export function featuredBookPath(slug: string) {
  return slug === 'rebel-rob-hr' ? '/teach-them-to-steal' : `/${slug}`
}
