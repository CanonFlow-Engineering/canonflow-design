import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AgentToRendererMessageSchema } from '@a2ui/web_core/v1_0';
import { caseCatalogId, caseSurfaceId, createCaseProcessor, initialMessages, revisionMessage } from '../src/a2ui-brief.js';

test('the local brief sends valid A2UI v1.0 messages', () => {
  const wire = initialMessages();
  for (const message of wire) assert(AgentToRendererMessageSchema.safeParse(message).success);
  assert.deepEqual(createCaseProcessor().processMessagesWithErrors(wire), []);

  const start = wire[0];
  assert(start && 'createSurface' in start);
  assert.equal(start.createSurface.catalogId, caseCatalogId);
  assert.equal(start.createSurface.sendDataModel, false);
});

test('changing revisions updates the existing surface with the correct source', () => {
  const update = revisionMessage('earlier');
  assert(update);
  assert(AgentToRendererMessageSchema.safeParse(update).success);
  const processor = createCaseProcessor();
  assert.deepEqual(processor.processMessagesWithErrors(initialMessages()), []);
  const surface = processor.getSurface(caseSurfaceId);
  assert(surface);
  assert.deepEqual(processor.processMessagesWithErrors([update]), []);
  assert.equal(processor.getSurface(caseSurfaceId), surface);
  assert.deepEqual(update.updateDataModel, {
    surfaceId: caseSurfaceId,
    path: '/',
    value: {
      outcome: 'Superseded source',
      summary: 'The earlier certificate lists coverage through 15 January 2027.',
      source: 'CERT-021 · rev 01 · p. 1',
      nextStep: 'Use the current revision for the coverage review.',
    },
  });
  assert.equal(revisionMessage('unrecognized'), undefined);
});
