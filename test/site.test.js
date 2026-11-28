import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderPrivacy } from '../scripts/build-site.mjs';

const md = readFileSync(new URL('../docs/PRIVACY.md', import.meta.url), 'utf8');

describe('privacy page', () => {
  const html = renderPrivacy(md);
  it('is a complete page with both languages', () => {
    expect(html).toContain('<title>개인정보 처리방침');
    expect(html).toContain('한국어');
    expect(html).toContain('English');
  });
  it('states the only two network destinations and the contact', () => {
    expect(html).toContain('huggingface.co');
    expect(html).toContain('api.github.com');
    expect(html).toContain('coronet.sob4n@icloud.com');
  });
  it('does not contain the old contact or the developer legal name', () => {
    expect(html).not.toContain('maflada');
  });
});
