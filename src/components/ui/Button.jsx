import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-terracotta text-cream hover:bg-terracotta-deep hover:shadow-lg hover:shadow-terracotta/30',
  accent: 'bg-clay text-ink hover:shadow-lg hover:shadow-clay/30',
  outline: 'border border-ink/15 text-ink hover:border-clay hover:text-clay',
}

export default function Button({
  to,
  href,
  type,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `inline-block rounded-full px-7 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type || 'button'} className={classes} {...props}>
      {children}
    </button>
  )
}
