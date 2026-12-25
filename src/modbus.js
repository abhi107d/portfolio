/** CRC-16/MODBUS over an array of bytes. */
export function crc16(bytes) {
  let crc = 0xffff;
  for (const b of bytes) {
    crc ^= b;
    for (let i = 0; i < 8; i++) crc = crc & 1 ? (crc >> 1) ^ 0xa001 : crc >> 1;
  }
  return crc;
}

/** Modbus RTU answer to "read holding registers" (function 03), 16-bit signed values. */
export function readResponse(unit, values) {
  const frame = [unit, 0x03, values.length * 2];
  for (const v of values) {
    const u = Math.round(v) & 0xffff;
    frame.push(u >> 8, u & 0xff);
  }
  const crc = crc16(frame);
  frame.push(crc & 0xff, crc >> 8);
  return frame;
}

export const hex = (bytes) => bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
