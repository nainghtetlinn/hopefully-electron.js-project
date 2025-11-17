import electron from "electron";

electron.contextBridge.exposeInMainWorld("electron", {
  subscribeStatistics: (callback) => {
    electron.ipcRenderer.on("statistics", (_, stats) => {
      callback(stats);
    });
  },
  getStaticData: () => {
    return electron.ipcRenderer.invoke("getStaticData");
  },
} satisfies Window["electron"]);
