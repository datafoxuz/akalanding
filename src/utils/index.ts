function isIOS() {
  if (typeof window === `undefined` || typeof navigator === `undefined`)
    return false;

  return /iPhone/i.test(navigator.userAgent || navigator.vendor);
}

function isAndroid() {
  var ua = navigator.userAgent.toLowerCase();
  return ua.indexOf("android") > -1;
}

export const getPlatformType = () => {
  if (isIOS()) return "ios";
  if (isAndroid()) return "android";
  return "unknown";
};
