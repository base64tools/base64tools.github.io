/* Pure transformations, shared by the browser and Node's regression tests. */
(function (root) {
  'use strict';
  function encode(text, charset = 'utf-8') {
    let bytes;
    if (charset === 'utf-8') bytes = new TextEncoder().encode(text);
    else {
      const limit = charset === 'ascii' ? 127 : 255;
      if (Array.from(text).some(c => c.codePointAt(0) > limit)) throw new Error('Input contains characters outside the selected character set.');
      bytes = Uint8Array.from(text, c => c.charCodeAt(0));
    }
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }
  function decode(text, charset = 'utf-8') {
    const clean = text.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/');
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 === 1 || (clean.includes('=') && clean.length % 4 !== 0)) throw new Error('Invalid Base64. Check the characters and padding.');
    const bytes = Uint8Array.from(atob(clean), c => c.charCodeAt(0));
    if (charset === 'ascii' && bytes.some(b => b > 127)) throw new Error('Decoded bytes are not ASCII. Try UTF-8 or ISO-8859-1.');
    if (charset !== 'utf-8') return Array.from(bytes, b => String.fromCharCode(b)).join('');
    try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
    catch { throw new Error('Decoded bytes are not valid UTF-8. Try ISO-8859-1 for single-byte text.'); }
  }
  function timestamp(text, unit) {
    if (!/^-?\d+(\.\d+)?$/.test(text.trim())) throw new Error('Enter a numeric timestamp, without trailing characters.');
    const number = Number(text);
    const ms = unit === 'ms' ? number : number * 1000;
    const date = new Date(ms);
    if (!Number.isFinite(ms) || Number.isNaN(date.getTime())) throw new Error('Timestamp is outside the supported date range.');
    return date.toISOString();
  }
  function count(text) {
    const n = Number(text);
    if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('Choose a whole number between 1 and 100.');
    return n;
  }
  const api = { encode, decode, timestamp, count };
  if (typeof module !== 'undefined') module.exports = api;
  else root.ToolCore = api;
})(globalThis);
