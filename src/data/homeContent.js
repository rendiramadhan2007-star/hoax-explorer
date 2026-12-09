import {
  LinkIcon,
  TextIcon,
  ImageIcon,
  CheckCircleIcon,
  AlertIcon,
  InfoIcon,
} from '../components/icons'

export const TABS = [
  {
    id: 'url',
    label: 'URL',
    Icon: LinkIcon,
    hint: 'Paste a news article or social media link',
  },
  {
    id: 'text',
    label: 'Text',
    Icon: TextIcon,
    hint: 'Paste the headline or message you want to check',
  },
  {
    id: 'image',
    label: 'Image/File',
    Icon: ImageIcon,
    hint: 'Upload a screenshot/image or a .txt file (max 5 MB)',
  },
]

export const FEATURES = [
  {
    Icon: CheckCircleIcon,
    tone: 'ok',
    title: 'Global Source Analysis',
    text: 'Cross-references claims with thousands of verified news sources worldwide.',
  },
  {
    Icon: AlertIcon,
    tone: 'warn',
    title: 'Bias & Sentiment Check',
    text: 'Identifies political bias, clickbait, and emotional manipulation tactics.',
  },
  {
    Icon: InfoIcon,
    tone: 'info',
    title: 'Screenshot OCR',
    text: 'Upload an image or message screenshot and our AI will extract and verify the text.',
  },
]
