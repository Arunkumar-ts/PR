import invariant from "tiny-invariant";

/**
 * Detects the browser from the user agent string.
 *
 * @param navigator - Optional navigator object (default: window.navigator)
 * @returns A string representing the browser name, or null if unknown.
 */
export function getUserAgentBrowser(
  navigator: Navigator = typeof window !== "undefined" ? window.navigator : undefined as unknown as Navigator
): string | null {
  invariant(navigator, "navigator is required");

  const { userAgent: ua, vendor } = navigator;
  const android = /(android)/i.test(ua);

  switch (true) {
    case /CriOS/.test(ua):
      return "Chrome for iOS";
    case /Edg\//.test(ua):
      return "Edge";
    case android && /Silk\//.test(ua):
      return "Silk";
    case /Chrome/.test(ua) && /Google Inc/.test(vendor):
      return "Chrome";
    case /Firefox\/\d+\.\d+$/.test(ua):
      return "Firefox";
    case android:
      return "AOSP";
    case /MSIE|Trident/.test(ua):
      return "IE";
    case /Safari/.test(ua) && /Apple Computer/.test(vendor):
      return "Safari";
    case /AppleWebKit/.test(ua):
      return "WebKit";
    default:
      return null;
  }
}