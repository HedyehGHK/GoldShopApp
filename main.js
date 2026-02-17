const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let mainWindow;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile("index.html");
}

// ---- APP EVENTS ----
app.whenReady().then(createMainWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
});

// ---- OPEN WINDOWS ----
function openWindow(file) {
  const win = new BrowserWindow({
    width: 1100,
    height: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile(file);
}

// IPC HANDLERS
ipcMain.on("open-new-purchase", () => openWindow("newPurchase.html"));
ipcMain.on("open-inventory", () => openWindow("inventory.html"));
ipcMain.on("open-invoice", () => openWindow("invoice.html"));
ipcMain.on("open-reports", () => openWindow("reports.html"));
ipcMain.on("open-home", () => openWindow("index.html"));
