import { texts } from '../data/texts.ts'
import { bindSingleLetters } from '../lib/bindSingleLetters.ts'
import { useLanguage } from './useLanguage.ts'

const pageTexts = bindSingleLetters(texts)

export const useTexts = () => pageTexts[useLanguage()]
