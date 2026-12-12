/**
 * VLADEVIL Local Vault
 * PIN never leaves the browser.
 * Uses Web Crypto API: PBKDF2 (310k iterations) + AES-GCM
 */

const SALT_KEY = "vladevil_salt";
const VAULT_KEY = "vladevil_vault";
const LOCK_TIMEOUT = 5 * 60 * 1000; // 5 minutes

export async function setupPin(pin: string): Promise<boolean> {
  if (!/^\d{6}$/.test(pin)) return false;

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveKey(pin, salt);

  // Store a verification token encrypted with the key
  const enc = new TextEncoder();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    enc.encode("VLADEVIL_VAULT_OK")
  );

  localStorage.setItem(SALT_KEY, bufferToBase64(salt));
  localStorage.setItem(
    VAULT_KEY,
    JSON.stringify({
      iv: bufferToBase64(iv),
      data: bufferToBase64(new Uint8Array(ciphertext)),
    })
  );

  sessionStorage.setItem("vladevil_unlocked", "1");
  startAutoLock();
  return true;
}

export async function unlock(pin: string): Promise<boolean> {
  const saltB64 = localStorage.getItem(SALT_KEY);
  const vaultRaw = localStorage.getItem(VAULT_KEY);
  if (!saltB64 || !vaultRaw) return false;

  try {
    const salt = base64ToBuffer(saltB64);
    const { iv, data } = JSON.parse(vaultRaw);
    const key = await deriveKey(pin, salt);

    const decrypted = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64ToBuffer(iv) },
      key,
      base64ToBuffer(data)
    );

    const text = new TextDecoder().decode(decrypted);
    if (text === "VLADEVIL_VAULT_OK") {
      sessionStorage.setItem("vladevil_unlocked", "1");
      startAutoLock();
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function isUnlocked(): boolean {
  return sessionStorage.getItem("vladevil_unlocked") === "1";
}

export function lock() {
  sessionStorage.removeItem("vladevil_unlocked");
}

export function hasVault(): boolean {
  return !!localStorage.getItem(VAULT_KEY);
}

function startAutoLock() {
  let timer: NodeJS.Timeout;
  const reset = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      lock();
      window.location.reload();
    }, LOCK_TIMEOUT);
  };
  ["mousemove", "keydown", "click", "scroll"].forEach((evt) =>
    window.addEventListener(evt, reset)
  );
  reset();
}

async function deriveKey(pin: string, salt: Uint8Array) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(pin),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: 310000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

function bufferToBase64(buffer: Uint8Array): string {
  return btoa(String.fromCharCode(...buffer));
}

function base64ToBuffer(b64: string): Uint8Array {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}
