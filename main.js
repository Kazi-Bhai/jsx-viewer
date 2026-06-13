const { app, BrowserWindow, ipcMain, dialog } = require('electron')
const path = require('path')
const fs = require('fs')

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: 'JSX Viewer',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadFile('index.html')
  win.setMenuBarVisibility(false)
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

// File open dialog
ipcMain.handle('open-file', async () => {
  const result = await dialog.showOpenDialog({
    title: 'JSX File বেছে নাও',
    filters: [{ name: 'JSX Files', extensions: ['jsx', 'js'] }],
    properties: ['openFile']
  })
  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0]
    const code = fs.readFileSync(filePath, 'utf-8')
    const fileName = path.basename(filePath)
    return { code, fileName }
  }
  return null
})
