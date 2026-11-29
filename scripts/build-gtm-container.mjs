// Generates docs/gtm-container.json, a Google Tag Manager container export that can be
// imported (Admin > Import Container > Merge) into the GTM-NG4FV2RZ workspace.
// Run: node scripts/build-gtm-container.mjs
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const ACCOUNT = '0'
const CONTAINER = '0'
const INIT_ALL_PAGES = '2147479573' // built-in "Initialization - All Pages" trigger
const ID_VAR = 'GA4 Measurement ID'

const tpl = (key, value) => ({ type: 'TEMPLATE', key, value })
const bool = (key, value) => ({ type: 'BOOLEAN', key, value: String(value) })
const mapRow = (parameter, parameterValue) => ({
  type: 'MAP',
  map: [tpl('parameter', parameter), tpl('parameterValue', parameterValue)],
})

// --- Variables -------------------------------------------------------------------------
const dlvParams = ['cta', 'network', 'section', 'project', 'time_spent_seconds', 'locale', 'page_title', 'page_location']
let nextVar = 1
const variables = [
  {
    accountId: ACCOUNT,
    containerId: CONTAINER,
    variableId: String(nextVar++),
    name: ID_VAR,
    type: 'c',
    parameter: [tpl('value', 'G-XXXXXXXXXX')],
    fingerprint: '0',
  },
  ...dlvParams.map((param) => ({
    accountId: ACCOUNT,
    containerId: CONTAINER,
    variableId: String(nextVar++),
    name: `DLV - ${param}`,
    type: 'v',
    parameter: [bool('setDefaultValue', false), tpl('name', param), { type: 'INTEGER', key: 'dataLayerVersion', value: '2' }],
    fingerprint: '0',
  })),
]
const dlv = (param) => `{{DLV - ${param}}}`

// --- Triggers --------------------------------------------------------------------------
const eventTrigger = (name, event, extraFilters = []) => ({
  accountId: ACCOUNT,
  containerId: CONTAINER,
  name,
  type: 'CUSTOM_EVENT',
  customEventFilter: [
    {
      type: 'EQUALS',
      parameter: [tpl('arg0', '{{_event}}'), tpl('arg1', event)],
    },
  ],
  ...(extraFilters.length ? { filter: extraFilters } : {}),
  fingerprint: '0',
})

const leadFilter = {
  type: 'MATCH_REGEX',
  parameter: [tpl('arg0', dlv('network')), tpl('arg1', '^(email|phone|linkedin)$')],
}

const triggerDefs = [
  ['CE - click_cta', 'click_cta'],
  ['CE - click_social', 'click_social'],
  ['CE - click_social (lead channels)', 'click_social', [leadFilter]],
  ['CE - click_nav', 'click_nav'],
  ['CE - click_project', 'click_project'],
  ['CE - download_cv', 'download_cv'],
  ['CE - scroll_depth', 'scroll_depth'],
  ['CE - section_engagement', 'section_engagement'],
  ['CE - virtual_page_view', 'virtual_page_view'],
]
let nextTrigger = 1
const triggerIds = {}
const triggers = triggerDefs.map(([name, event, filters]) => {
  const triggerId = String(nextTrigger++)
  triggerIds[name] = triggerId
  return { ...eventTrigger(name, event, filters), triggerId }
})

// --- Tags ------------------------------------------------------------------------------
let nextTag = 1
const baseTag = (name, type, parameter, trigger) => ({
  accountId: ACCOUNT,
  containerId: CONTAINER,
  tagId: String(nextTag++),
  name,
  type,
  parameter,
  fingerprint: '0',
  firingTriggerId: [trigger],
  tagFiringOption: 'ONCE_PER_EVENT',
  monitoringMetadata: { type: 'MAP' },
  consentSettings: { consentStatus: 'NOT_SET' },
})

const ga4Event = (name, trigger, eventName, params) =>
  baseTag(
    name,
    'gaawe',
    [
      bool('sendEcommerceData', false),
      tpl('eventName', eventName),
      tpl('measurementIdOverride', `{{${ID_VAR}}}`),
      { type: 'LIST', key: 'eventSettingsTable', list: params.map(([p, v]) => mapRow(p, v)) },
    ],
    triggerIds[trigger],
  )

const locale = ['locale', dlv('locale')]

const tags = [
  baseTag('Google tag - GA4', 'googtag', [tpl('tagId', `{{${ID_VAR}}}`)], INIT_ALL_PAGES),
  ga4Event('GA4 - click_cta', 'CE - click_cta', 'click_cta', [['cta', dlv('cta')], locale]),
  ga4Event('GA4 - click_social', 'CE - click_social', 'click_social', [['network', dlv('network')], locale]),
  ga4Event('GA4 - generate_lead', 'CE - click_social (lead channels)', 'generate_lead', [['method', dlv('network')], locale]),
  ga4Event('GA4 - click_nav', 'CE - click_nav', 'click_nav', [['section', dlv('section')], locale]),
  ga4Event('GA4 - click_project', 'CE - click_project', 'click_project', [['project', dlv('project')], locale]),
  ga4Event('GA4 - download_cv', 'CE - download_cv', 'download_cv', [locale]),
  ga4Event('GA4 - scroll_depth', 'CE - scroll_depth', 'scroll_depth', [['section', dlv('section')], locale]),
  ga4Event('GA4 - section_engagement', 'CE - section_engagement', 'section_engagement', [
    ['section', dlv('section')],
    ['time_spent_seconds', dlv('time_spent_seconds')],
    locale,
  ]),
  ga4Event('GA4 - page_view (language switch)', 'CE - virtual_page_view', 'page_view', [
    ['page_title', dlv('page_title')],
    ['page_location', dlv('page_location')],
    locale,
  ]),
]

const container = {
  exportFormatVersion: 2,
  exportTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
  containerVersion: {
    path: `accounts/${ACCOUNT}/containers/${CONTAINER}/versions/0`,
    accountId: ACCOUNT,
    containerId: CONTAINER,
    containerVersionId: '0',
    container: {
      path: `accounts/${ACCOUNT}/containers/${CONTAINER}`,
      accountId: ACCOUNT,
      containerId: CONTAINER,
      name: 'Portfolio Jennifer Arabel',
      publicId: 'GTM-NG4FV2RZ',
      usageContext: ['WEB'],
      fingerprint: '0',
      tagManagerUrl: '',
    },
    tag: tags,
    trigger: triggers,
    variable: variables,
    builtInVariable: [{ accountId: ACCOUNT, containerId: CONTAINER, type: 'EVENT', name: 'Event' }],
    fingerprint: '0',
  },
}

await mkdir(join(root, 'docs'), { recursive: true })
await writeFile(join(root, 'docs', 'gtm-container.json'), JSON.stringify(container, null, 2) + '\n')
console.log(`docs/gtm-container.json: ${tags.length} tags, ${triggers.length} triggers, ${variables.length} variables`)
