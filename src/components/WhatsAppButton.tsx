import { useEffect, useState } from 'react'
import { trackEvent } from '../hooks/useTrack'
import { useLanguage } from '../i18n/LanguageContext'
import { whatsappUrl } from '../lib/whatsapp'

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.53 14.94L2 22l5.2-1.47A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.09.87.83-3.01-.2-.31a8.2 8.2 0 1 1 6.94 3.78Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31 2.7 2.7 0 0 0-.86 2.03 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.14 3.66c.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  )
}

/**
 * Floating WhatsApp shortcut. Appears once the visitor scrolls past the hero
 * and hides while the Contact section (which has its own button) is on screen.
 */
export function WhatsAppButton() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const contact = document.getElementById('contacto')
      const contactInView = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.75 : false
      setVisible(window.scrollY > 500 && !contactInView)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <a
      href={whatsappUrl(t('contact.whatsappMessage'))}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t('contact.whatsappCta')}
      title={t('contact.whatsappCta')}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => trackEvent('click_social', { network: 'whatsapp', placement: 'floating' })}
      className={`fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#1da851] text-white shadow-lg shadow-black/30 transition duration-300 hover:scale-105 hover:bg-[#178f44] focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:bottom-6 sm:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
