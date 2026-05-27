import { contextBridge, ipcRenderer } from "electron";
import { createAssistantApi } from "./api.js";

contextBridge.exposeInMainWorld("windowsAssistant", createAssistantApi(ipcRenderer));
