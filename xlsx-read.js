/* Minimal .xlsx reader: first worksheet -> array of rows of strings. No dependencies.
   Needs DecompressionStream('deflate-raw') for compressed entries (all current browsers, Node 18+). */
(function (root) {
  'use strict';

  function u16(v, o) { return v.getUint16(o, true); }
  function u32(v, o) { return v.getUint32(o, true); }

  function unzip(buffer) {
    var bytes = new Uint8Array(buffer), view = new DataView(buffer);
    var end = -1;
    for (var i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
      if (u32(view, i) === 0x06054b50) { end = i; break; }
    }
    if (end < 0) throw new Error('not-xlsx');
    var count = u16(view, end + 10), offset = u32(view, end + 16), entries = {};
    for (var n = 0; n < count; n++) {
      if (u32(view, offset) !== 0x02014b50) throw new Error('not-xlsx');
      var method = u16(view, offset + 10), csize = u32(view, offset + 20);
      var nameLen = u16(view, offset + 28), extraLen = u16(view, offset + 30), commentLen = u16(view, offset + 32), local = u32(view, offset + 42);
      var name = new TextDecoder().decode(bytes.subarray(offset + 46, offset + 46 + nameLen));
      var dataStart = local + 30 + u16(view, local + 26) + u16(view, local + 28);
      entries[name] = { method: method, data: bytes.subarray(dataStart, dataStart + csize) };
      offset += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  function inflate(entry) {
    if (entry.method === 0) return Promise.resolve(entry.data);
    if (entry.method !== 8) return Promise.reject(new Error('unsupported-compression'));
    var stream = new Blob([entry.data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }

  function text(entry) {
    return inflate(entry).then(function (bytes) { return new TextDecoder('utf-8').decode(bytes); });
  }

  function decodeXml(value) {
    return value.replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g, function (m, e) {
      if (e === 'lt') return '<'; if (e === 'gt') return '>'; if (e === 'amp') return '&'; if (e === 'quot') return '"'; if (e === 'apos') return "'";
      return String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    });
  }

  function textOf(xml) {
    var out = '', re = /<t\b[^>]*>([\s\S]*?)<\/t>/g, m;
    while ((m = re.exec(xml))) out += decodeXml(m[1]);
    return out;
  }

  function columnIndex(ref) {
    var letters = /^[A-Z]+/.exec(ref)[0], n = 0;
    for (var i = 0; i < letters.length; i++) n = n * 26 + letters.charCodeAt(i) - 64;
    return n - 1;
  }

  function parseShared(xml) {
    var list = [], re = /<si\b[^>]*>([\s\S]*?)<\/si>/g, m;
    while ((m = re.exec(xml))) list.push(textOf(m[1]));
    return list;
  }

  function parseSheet(xml, shared) {
    var rows = [], rowRe = /<row\b[^>]*>([\s\S]*?)<\/row>/g, rm;
    while ((rm = rowRe.exec(xml))) {
      var cells = [], cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, cm;
      while ((cm = cellRe.exec(rm[1]))) {
        var attrs = cm[1], body = cm[2] || '';
        var ref = /\br="([A-Z]+\d+)"/.exec(attrs);
        if (!ref) continue;
        var type = (/\bt="([^"]+)"/.exec(attrs) || [])[1];
        var v = /<v>([\s\S]*?)<\/v>/.exec(body);
        var value = '';
        if (type === 's' && v) value = shared[Number(v[1])] || '';
        else if (type === 'inlineStr') value = textOf(body);
        else if (v) value = decodeXml(v[1]);
        cells[columnIndex(ref[1])] = value;
      }
      var row = [];
      for (var i = 0; i < cells.length; i++) row.push(cells[i] === undefined ? '' : String(cells[i]));
      rows.push(row);
    }
    return rows;
  }

  function read(buffer) {
    var entries;
    try { entries = unzip(buffer); } catch (error) { return Promise.reject(error); }
    var sheetName = Object.keys(entries).filter(function (n) { return /^xl\/worksheets\/sheet\d+\.xml$/.test(n); }).sort()[0];
    if (!sheetName) return Promise.reject(new Error('no-sheet'));
    var sharedPromise = entries['xl/sharedStrings.xml'] ? text(entries['xl/sharedStrings.xml']).then(parseShared) : Promise.resolve([]);
    return Promise.all([sharedPromise, text(entries[sheetName])]).then(function (r) { return parseSheet(r[1], r[0]); });
  }

  var api = { read: read };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SteelXlsxRead = api;
})(typeof window !== 'undefined' ? window : globalThis);
