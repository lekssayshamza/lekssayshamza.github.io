import { GithubIcon, HtbIcon, LinkedinIcon, ThmIcon } from './BrandIcons'

interface SocialIconProps {
  label: string
  className?: string
}

export function SocialIcon({ label, className }: SocialIconProps) {
  const size = className ?? 'size-5'

  switch (label) {
    case 'GitHub':
      return <GithubIcon className={size} />
    case 'LinkedIn':
      return <LinkedinIcon className={size} />
    case 'TryHackMe':
      return <ThmIcon className={size} />
    case 'Hack The Box':
      return <HtbIcon className={size} />
    default:
      return <GithubIcon className={size} />
  }
}