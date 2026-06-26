import type { IconName } from '@/components/icons'

export type Feature = {
  id: string
  title: string
  tagline: string
  description: string
  icon: IconName
  /** tailwind col/row span classes for the bento layout (desktop) */
  span: string
  points: string[]
}

export const features: Feature[] = [
  {
    id: 'predictive-analytics',
    title: 'Predictive Analytics',
    tagline: 'See what happens next',
    description:
      'Forecast revenue, churn, and demand with continuously-trained models that adapt to your data in real time.',
    icon: 'chart-pie',
    span: 'lg:col-span-2 lg:row-span-2',
    points: ['Auto-retraining models', 'Confidence intervals', 'No-code forecasts'],
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    tagline: 'Pipelines that run themselves',
    description:
      'Drag-and-drop automations trigger on any event and chain across your entire stack.',
    icon: 'arrow-path',
    span: 'lg:col-span-2',
    points: ['Event triggers', 'Branching logic', '300+ connectors'],
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing',
    tagline: 'Ask your data anything',
    description:
      'Query datasets in plain English and get charts, summaries, and answers instantly.',
    icon: 'search',
    span: '',
    points: ['Semantic search', 'Auto summaries', 'Multi-language'],
  },
  {
    id: 'api-integrations',
    title: 'API Integrations',
    tagline: 'Connect everything',
    description:
      'A unified API and pre-built connectors keep every source and destination in sync.',
    icon: 'link-solid',
    span: '',
    points: ['REST & GraphQL', 'Webhooks', 'Typed SDKs'],
  },
  {
    id: 'secure-infrastructure',
    title: 'Secure Infrastructure',
    tagline: 'Enterprise-grade by default',
    description:
      'SOC 2 Type II, end-to-end encryption, and granular role-based access on isolated infrastructure.',
    icon: 'cube',
    span: 'lg:col-span-2',
    points: ['SOC 2 Type II', 'E2E encryption', 'RBAC & SSO'],
  },
  {
    id: 'real-time-processing',
    title: 'Real-Time Processing',
    tagline: 'Millisecond latency',
    description:
      'A streaming engine processes millions of events per second with sub-50ms latency.',
    icon: 'arrow-trending-up',
    span: 'lg:col-span-2',
    points: ['Stream processing', 'Sub-50ms p99', 'Auto-scaling'],
  },
]
