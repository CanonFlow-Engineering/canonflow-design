import type { LitComponentApi } from '@a2ui/lit';
import {
  A2uiCard, A2uiColumn, A2uiText, Catalog, MessageProcessor,
  type AgentToRendererMessage, type UpdateDataModelMessage,
} from '@a2ui/web_core/v1_0';
import { caseBrief, decodeRevision, type CaseBrief } from './case-brief.js';

export const caseCatalogId = 'urn:canonflow:a2ui:case-brief:1';
export const caseSurfaceId = 'supplier-brief';

export function createCaseProcessor(): MessageProcessor<LitComponentApi> {
  const catalog = new Catalog<LitComponentApi>(caseCatalogId, '1.0', [A2uiCard, A2uiColumn, A2uiText]);
  return new MessageProcessor<LitComponentApi>([catalog]);
}

function modelUpdate(brief: CaseBrief): UpdateDataModelMessage {
  return { version: '1.0', updateDataModel: { surfaceId: caseSurfaceId, path: '/', value: brief } };
}

export function revisionMessage(value: unknown): UpdateDataModelMessage | undefined {
  const revision = decodeRevision(value);
  if (revision === undefined) return undefined;
  return modelUpdate(caseBrief(revision));
}

export function initialMessages(): AgentToRendererMessage[] {
  return [
    { version: '1.0', createSurface: { surfaceId: caseSurfaceId, catalogId: caseCatalogId, sendDataModel: false } },
    {
      version: '1.0', updateComponents: {
        surfaceId: caseSurfaceId,
        components: [
          { id: 'root', component: 'Card', child: 'brief' },
          { id: 'brief', component: 'Column', children: ['outcome', 'summary', 'source', 'nextStep'] },
          { id: 'outcome', component: 'Text', text: { '@path': '/outcome' } },
          { id: 'summary', component: 'Text', text: { '@path': '/summary' } },
          { id: 'source', component: 'Text', variant: 'caption', text: { '@path': '/source' } },
          { id: 'nextStep', component: 'Text', text: { '@path': '/nextStep' } },
        ],
      },
    },
    modelUpdate(caseBrief({ kind: 'current' })),
  ];
}
