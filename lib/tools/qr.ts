/** Helpers for building QR code payloads. */

export type WifiSecurity = "WPA" | "WEP" | "nopass";

export interface WifiDetails {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
}

/** Backslash-escapes the characters that are special in the Wi-Fi QR format: \ ; , : and ". */
function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

/**
 * Builds the Wi-Fi network string that iPhone and Android cameras recognise, for example
 * `WIFI:T:WPA;S:Home Network;P:secret;;`. WPA also covers WPA2 and WPA3 networks.
 */
export function wifiPayload({ ssid, password, security, hidden }: WifiDetails): string {
  let out = `WIFI:T:${security};S:${escapeWifi(ssid)};`;
  if (security !== "nopass") out += `P:${escapeWifi(password)};`;
  if (hidden) out += "H:true;";
  return out + ";";
}
