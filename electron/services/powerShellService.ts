import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export async function runPowerShell(command: string, timeout = 8000): Promise<string> {
  const { stdout } = await execFileAsync(
    "powershell.exe",
    ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", command],
    {
      timeout,
      windowsHide: true,
      maxBuffer: 1024 * 1024,
    },
  );

  return stdout.trim();
}

export async function runPowerShellJson<T>(command: string, fallback: T, timeout = 8000): Promise<T> {
  try {
    const output = await runPowerShell(`${command} | ConvertTo-Json -Compress`, timeout);
    if (!output) {
      return fallback;
    }

    try {
      return JSON.parse(output) as T;
    } catch (parseError) {
      // Log parse error for debugging but return fallback gracefully
      console.debug(
        `PowerShell JSON parse error: ${parseError instanceof Error ? parseError.message : String(parseError)}. Output was: ${output.substring(0, 100)}...`,
      );
      return fallback;
    }
  } catch (error) {
    console.debug(`PowerShell execution failed: ${error instanceof Error ? error.message : String(error)}`);
    return fallback;
  }
}
