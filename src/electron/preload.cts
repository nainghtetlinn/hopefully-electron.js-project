import electron from "electron";

/**
 * webContents -> send (fire and forget) -> ipcRenderer -> on
 * ipcRenderer -> send (fire and forget) -> ipcMain -> on
 * ipcRenderer -> invoke (waiting for result) -> ipcMain -> handle
 */

electron.contextBridge.exposeInMainWorld("electron", {
  subscribeStatistics: (callback) => {
    ipcOn("statistics", callback);
  },
  getStaticData: () => {
    return ipcInvoke("getStaticData");
  },
} satisfies Window["electron"]);

/**
 * Utility functions
 */
function ipcInvoke<Key extends keyof EventPayloadMapping>(
  key: Key
): Promise<EventPayloadMapping[Key]> {
  return electron.ipcRenderer.invoke(key);
}

function ipcOn<Key extends keyof EventPayloadMapping>(
  key: Key,
  callback: (payload: EventPayloadMapping[Key]) => void
) {
  electron.ipcRenderer.on(key, (_event, payload) => callback(payload));
}
