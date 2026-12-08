const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

// 便携版：把用户数据（localStorage）放在 exe 同级目录，跟着程序走
const portableDir = process.env.PORTABLE_EXECUTABLE_DIR;
if (portableDir) {
  app.setPath('userData', path.join(portableDir, 'TodoData'));
}

function createWindow() {
  const win = new BrowserWindow({
    width: 560,
    height: 900,
    minWidth: 380,
    minHeight: 560,
    title: '今日待办',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      spellcheck: false
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
  Menu.setApplicationMenu(null);

  // 外部链接用系统浏览器打开，避免在系统浏览器内跳转
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
