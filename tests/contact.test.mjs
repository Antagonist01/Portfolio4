import test from 'node:test';
import assert from 'node:assert/strict';
import { createMailtoLink } from '../client/src/lib/contact.ts';

test('contact opens an encoded draft to the owner and keeps visitor input out of email headers', () => {
  const result = new URL(createMailtoLink({ name: 'Sam\r\nBcc:other@example.test', email: 'sam@example.test', message: 'A & B?\nKeep #notes + context.' }));
  assert.equal(result.protocol, 'mailto:');
  assert.equal(result.pathname, 'dwivedishivam828734@gmail.com');
  assert.deepEqual([...result.searchParams.keys()], ['subject', 'body']);
  assert.equal(result.searchParams.get('subject'), 'Portfolio Contact: Sam Bcc:other@example.test');
  assert.match(result.searchParams.get('body'), /A & B\?\nKeep #notes \+ context\./);
});
