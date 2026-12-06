import { useEffect, useRef } from 'react'
import { contactOptions } from '../portfolio/portfolioData'

export function ContactMenu({ onClose }: { onClose: () => void }) {
  const menu = useRef<HTMLDivElement>(null)
  useEffect(() => { menu.current?.querySelector('a')?.focus() }, [])

  return (
    <section className="town-dialogue contact-menu" aria-labelledby="contact-menu-heading">
      <h2 id="contact-menu-heading">How may I help you?</h2>
      <div ref={menu} className="contact-menu-options" onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          onClose()
          return
        }
        const controls = [...event.currentTarget.querySelectorAll<HTMLElement>('a, button')]
        const index = controls.indexOf(document.activeElement as HTMLElement)
        const offset = { ArrowDown: 2, ArrowUp: -2, ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (event.key === ' ' && event.target instanceof HTMLAnchorElement) {
          event.preventDefault()
          event.target.click()
        } else if (offset !== undefined) {
          event.preventDefault()
          controls[Math.max(0, Math.min(index + offset, controls.length - 1))]?.focus()
        }
      }}>
        {contactOptions.map(({ label, href, external }) => (
          <a key={label} href={href} target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined} onClick={(event) => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onClose()
            }}>{label}</a>
        ))}
        <button type="button" onClick={onClose}>Cancel</button>
      </div>
    </section>
  )
}
