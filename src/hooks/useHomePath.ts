import { useLocation } from '@tanstack/react-router'
import { languages } from '../data/languages.ts'
import { useLanguage } from './useLanguage.ts'

export function useHomePath() {
    const { path } = languages[useLanguage()]
    return { homePath: path, isHome: useLocation().pathname === path }
}
