/* Bezbiblioteczny, strumieniowy enkoder .zip (CRC-32 + STORE + UTF-8 flag 0x0800) */
(function (global) {
  'use strict';

  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32Bytes(u8, seed = 0) {
    let crc = (seed ^ 0xffffffff) >>> 0;
    for (let i = 0; i < u8.length; i++) {
      crc = CRC_TABLE[(crc ^ u8[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function toDosDateTime(dateInput) {
    const d = dateInput instanceof Date ? dateInput : new Date();
    const year = Math.max(1980, Math.min(2107, d.getFullYear()));
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const hours = d.getHours();
    const minutes = d.getMinutes();
    const seconds = Math.floor(d.getSeconds() / 2);
    const dosTime = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
    const dosDate = (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
    return { dosTime, dosDate };
  }

  function normalizePath(path) {
    return String(path || '')
      .replace(/\\/g, '/')
      .replace(/^\/+/, '')
      .replace(/\/+/g, '/');
  }

  class ZipWriter {
    constructor() {
      this.entries = [];
      this.encoder = new TextEncoder();
    }

    addText(path, text, date = new Date()) {
      const bytes = this.encoder.encode(String(text ?? ''));
      this.entries.push({
        path: normalizePath(path),
        kind: 'bytes',
        data: bytes,
        date
      });
    }

    addBytes(path, uint8Array, date = new Date()) {
      const bytes = uint8Array instanceof Uint8Array
        ? uint8Array
        : new Uint8Array(uint8Array);
      this.entries.push({
        path: normalizePath(path),
        kind: 'bytes',
        data: bytes,
        date
      });
    }

    addBlob(path, blob, date = new Date()) {
      if (!(blob instanceof Blob)) {
        throw new TypeError('addBlob requires a Blob instance');
      }
      this.entries.push({
        path: normalizePath(path),
        kind: 'blob',
        data: blob,
        date
      });
    }

    async build(onProgress) {
      const parts = [];
      const centralHeaders = [];
      let offset = 0;
      const total = this.entries.length;

      for (let idx = 0; idx < total; idx++) {
        const entry = this.entries[idx];
        const nameBytes = this.encoder.encode(entry.path);
        const { dosTime, dosDate } = toDosDateTime(entry.date);

        let crc = 0;
        let size = 0;
        let payloadPart = null;

        if (entry.kind === 'bytes') {
          const bytes = entry.data;
          crc = crc32Bytes(bytes);
          size = bytes.byteLength;
          payloadPart = bytes;
        } else {
          const blob = entry.data;
          const buf = await blob.arrayBuffer();
          const u8 = new Uint8Array(buf);
          crc = crc32Bytes(u8);
          size = u8.byteLength;
          // Odkładamy oryginalny Blob do finalnego kontenera, zwalniając bufor ArrayBuffer po wyjściu z pętli
          payloadPart = blob;
        }

        // Local File Header (30 bajtów + nazwa UTF-8)
        const lfh = new ArrayBuffer(30 + nameBytes.length);
        const lv = new DataView(lfh);
        lv.setUint32(0, 0x04034b50, true);  // Signature
        lv.setUint16(4, 20, true);          // Version needed (2.0)
        lv.setUint16(6, 0x0800, true);      // General purpose bit flag: UTF-8 filename
        lv.setUint16(8, 0, true);           // Compression method: 0 = STORE
        lv.setUint16(10, dosTime, true);    // Mod time
        lv.setUint16(12, dosDate, true);    // Mod date
        lv.setUint32(14, crc, true);        // CRC-32
        lv.setUint32(18, size >>> 0, true); // Compressed size
        lv.setUint32(22, size >>> 0, true); // Uncompressed size
        lv.setUint16(26, nameBytes.length, true); // File name length
        lv.setUint16(28, 0, true);          // Extra field length
        new Uint8Array(lfh, 30).set(nameBytes);

        // Central Directory File Header (46 bajtów + nazwa UTF-8)
        const cdh = new ArrayBuffer(46 + nameBytes.length);
        const cv = new DataView(cdh);
        cv.setUint32(0, 0x02014b50, true);  // Signature
        cv.setUint16(4, 20, true);          // Version made by
        cv.setUint16(6, 20, true);          // Version needed
        cv.setUint16(8, 0x0800, true);      // General purpose bit flag: UTF-8
        cv.setUint16(10, 0, true);          // Compression method: 0 = STORE
        cv.setUint16(12, dosTime, true);    // Mod time
        cv.setUint16(14, dosDate, true);    // Mod date
        cv.setUint32(16, crc, true);        // CRC-32
        cv.setUint32(20, size >>> 0, true); // Compressed size
        cv.setUint32(24, size >>> 0, true); // Uncompressed size
        cv.setUint16(28, nameBytes.length, true); // File name length
        cv.setUint16(30, 0, true);          // Extra field length
        cv.setUint16(32, 0, true);          // File comment length
        cv.setUint16(34, 0, true);          // Disk number start
        cv.setUint16(36, 0, true);          // Internal file attributes
        cv.setUint32(38, 0, true);          // External file attributes
        cv.setUint32(42, offset >>> 0, true); // Relative offset of local header
        new Uint8Array(cdh, 46).set(nameBytes);

        parts.push(new Uint8Array(lfh));
        parts.push(payloadPart);
        centralHeaders.push(new Uint8Array(cdh));

        offset += 30 + nameBytes.length + size;

        if (typeof onProgress === 'function') {
          onProgress(idx + 1, total, entry.path);
        }
      }

      const centralDirOffset = offset;
      let centralDirSize = 0;
      for (const cdh of centralHeaders) {
        parts.push(cdh);
        centralDirSize += cdh.byteLength;
      }

      // End of Central Directory Record (22 bajty)
      const eocd = new ArrayBuffer(22);
      const ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true); // Signature
      ev.setUint16(4, 0, true);          // Number of this disk
      ev.setUint16(6, 0, true);          // Disk where central dir starts
      ev.setUint16(8, total, true);      // Entries on this disk
      ev.setUint16(10, total, true);     // Total entries
      ev.setUint32(12, centralDirSize >>> 0, true);
      ev.setUint32(16, centralDirOffset >>> 0, true);
      ev.setUint16(20, 0, true);         // Comment length
      parts.push(new Uint8Array(eocd));

      return new Blob(parts, { type: 'application/zip' });
    }
  }

  global.ZipWriter = ZipWriter;
})(typeof window !== 'undefined' ? window : globalThis);
