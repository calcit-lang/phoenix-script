// Phoenix runs scripts in JavaScriptCore, which may not provide TextEncoder.
// @calcit/procs >= 0.59 constructs one at module load, so provide a UTF-8 fallback.
if (typeof globalThis.TextEncoder === "undefined") {
  globalThis.TextEncoder = class TextEncoder {
    get encoding() {
      return "utf-8";
    }
    encode(input = "") {
      const binary = unescape(encodeURIComponent(String(input)));
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
      return bytes;
    }
  };
}
