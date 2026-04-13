import { createContext, useContext, useState } from 'react'
import { getT, LANGS } from '../model/i18n'

const LangContext = createContext(null)

/**
 * Wrap the app with this provider to make language available everywhere.
 */
export function LangProvider({ children }) {
  const [lang, setLang] = useState('id')

  function toggleLang() {
    setLang(prev => (prev === 'id' ? 'en' : 'id'))
  }

  const t = getT(lang)

  return (
    <LangContext.Provider value={{ lang, t, toggleLang, LANGS }}>
      {children}
    </LangContext.Provider>
  )
}

/**
 * Hook — use inside any component to get { lang, t, toggleLang }.
 */
export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
