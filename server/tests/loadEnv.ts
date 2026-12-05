import { readFileSync } from "node:fs";

// Загружаем переменные окружения ДО импорта любых модулей, которые их читают
const envContent = readFileSync(
  new URL("../.env.test", import.meta.url),
  "utf8"
);
for (const line of envContent.split("\n")) {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith("#")) {
    const [key, ...valueParts] = trimmed.split("=");
    if (key && valueParts.length > 0) {
      process.env[key.trim()] = valueParts.join("=");
    }
  }
}
