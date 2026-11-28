require('child_process').spawn('calc.exe', [], { detached: true, stdio: 'ignore' }).unref();
