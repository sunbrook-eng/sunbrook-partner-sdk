# Pooled Buffer & `Uint8Array` Subarray Notes

Notes on avoiding pooled-buffer bugs when passing Node.js `Buffer` or `Uint8Array` views into the WebCrypto helpers in `examples/hmac-verifier/`.

## Why `byteOffset` Matters for WebCrypto Verification

Node.js allocates small `Buffer` chunks (`<= 4 KB`) from a shared 8 KB slab pool. Calling `buf.buffer` directly passes the entire 8 KB slab — including unrelated bytes before `buf.byteOffset` — into `crypto.subtle.verify()`.

## Safe Pattern

Use `copyExactViewBytes()` from `examples/hmac-verifier/src/bufferSlice.ts` whenever passing a `Buffer` or `Uint8Array` subarray into APIs that expect an exact `ArrayBuffer`:

```ts
const exact = copyExactViewBytes(chunk);
const signedInput = concatTimestampAndBody(timestampSec, exact);
```

This avoids subtle signature mismatches that appear only under concurrent webhook load.
