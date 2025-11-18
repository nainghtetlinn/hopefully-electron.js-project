import { BrowserWindow, Menu, Tray, app } from "electron";
import { getAssetPath } from "../pathResolver.js";
import path from "node:path";

export function createTray(mainWindow: BrowserWindow) {
  const tray = new Tray(path.join(getAssetPath(), "trayIcon.png"));

  tray.setContextMenu(
    Menu.buildFromTemplate([
      {
        label: "Show",
        click: () => {
          const [w, h] = mainWindow.getSize();
          mainWindow.show();
          mainWindow.setSize(w, h);
          if (app.dock) {
            app.dock.show();
          }
        },
      },
      {
        label: "Quit",
        click: () => app.quit(),
      },
    ])
  );
}
