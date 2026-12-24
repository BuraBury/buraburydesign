import { texts } from '../data/texts.ts'
import { useLanguage } from './useLanguage.ts'

export const useTexts = () => texts[useLanguage()]
