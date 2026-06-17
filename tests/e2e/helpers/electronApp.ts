import path from "node:path";
import { fileURLToPath } from "node:url";
import electronPath from "electron";
import { _electron as electron, type ElectronApplication, type Page } from "playwright";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "../../..");

export interface LaunchedElectronApp {
  app: ElectronApplication;
  page: Page;
}

export async function launchWindowsSetupAssistant(): Promise<LaunchedElectronApp> {
  const app = await electron.launch({
    executablePath: electronPath as unknown as string,
    args: [path.join(projectRoot, "dist-electron/electron/main/index.js")],
    env: {
      ...process.env,
      NODE_ENV: "test",
      VITE_DEV_SERVER_URL: "",
    },
  });
  const page = await app.firstWindow();
  await page.waitForLoadState("domcontentloaded");
  await page.getByRole("heading", { name: "Windows Setup Assistant" }).waitFor({ timeout: 30_000 });

  return { app, page };
}
