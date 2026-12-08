import { A2uiSurface } from '@a2ui/lit';
import { setMarkdownRenderer } from '@a2ui/web_core/v1_0';
import { caseSurfaceId, createCaseProcessor, initialMessages, revisionMessage } from './a2ui-brief.js';
import { escapeHtmlText } from './html-text.js';

const picker = document.getElementById('renderer-picker');
const option = document.getElementById('renderer-a2ui');
const preview = document.getElementById('a2ui-preview');
const mount = document.getElementById('a2ui-surface-host');
const revisions = document.getElementById('a2ui-revision');
const messages = document.getElementById('a2ui-messages');
const feedback = document.getElementById('a2ui-feedback');

if (picker instanceof HTMLFieldSetElement && option instanceof HTMLInputElement && preview instanceof HTMLElement &&
  mount instanceof HTMLElement && revisions instanceof HTMLSelectElement && messages instanceof HTMLElement && feedback instanceof HTMLElement) {
  const processor = createCaseProcessor();

  setMarkdownRenderer((value) => Promise.resolve(escapeHtmlText(value)));

  const initial = initialMessages();
  const faults = processor.processMessagesWithErrors(initial);
  const model = processor.getSurface(caseSurfaceId);
  if (faults.length === 0 && model !== undefined) {
    const surface = new A2uiSurface();
    surface.surface = model;
    mount.replaceChildren(surface);
    messages.textContent = initial.map((message) => JSON.stringify(message)).join('\n\n');
    revisions.value = 'current';
    option.checked = true;
    preview.hidden = false;
    picker.hidden = false;

    revisions.addEventListener('change', () => {
      const selected = revisions.value;
      const update = revisionMessage(selected);
      if (update === undefined) return;
      const errors = processor.processMessagesWithErrors([update]);
      if (errors.length > 0) {
        feedback.textContent = 'The case brief could not be updated.';
        return;
      }

      messages.textContent = [...initial.slice(0, 2), update].map((message) => JSON.stringify(message)).join('\n\n');
      feedback.textContent = selected === 'current' ? 'Showing the current certificate.' : 'Showing the earlier certificate.';
    });
  } else {
    messages.textContent = 'The A2UI sample could not be loaded.';
  }
}
