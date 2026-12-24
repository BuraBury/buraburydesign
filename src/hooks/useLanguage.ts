import { useLocation } from '@tanstack/react-router'
import { languageOf } from '../data/languages.ts'

export const useLanguage = () => languageOf(useLocation().pathname)
