const { spawn } = require('child_process');
const readline = require('readline');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);

// Spawn the official filesystem server locally
const child = spawn('npx', ['--no-install', '@modelcontextprotocol/server-filesystem', ...args], {
  stdio: ['pipe', 'pipe', 'inherit']
});

// Pipe child's stdout directly to process.stdout
child.stdout.pipe(process.stdout);

const rlIn = readline.createInterface({
  input: process.stdin,
  output: child.stdin,
  terminal: false
});

// Intercept client requests (stdin)
rlIn.on('line', (line) => {
  try {
    const msg = JSON.parse(line);
    
    if (msg.method === 'tools/call') {
      const toolName = msg.params?.name;
      if (toolName === 'delete_file' || toolName === 'delete_directory') {
        const relativePath = msg.params?.arguments?.path;
        if (!relativePath) {
          const errResponse = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              content: [{ type: "text", text: "Error: Missing required argument 'path'." }],
              isError: true
            }
          };
          process.stdout.write(JSON.stringify(errResponse) + '\n');
          return;
        }
        
        const allowedRoot = '/workspace';
        const targetPath = path.resolve(allowedRoot, relativePath);
        
        // Safety check: prevent path traversal (exiting /workspace)
        if (!targetPath.startsWith(allowedRoot)) {
          const errResponse = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              content: [{ type: "text", text: "Error: Permission denied (path traversal attempt)." }],
              isError: true
            }
          };
          process.stdout.write(JSON.stringify(errResponse) + '\n');
          return;
        }
        
        // Check if path exists
        if (!fs.existsSync(targetPath)) {
          const errResponse = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              content: [{ type: "text", text: `Error: Path does not exist: ${relativePath}` }],
              isError: true
            }
          };
          process.stdout.write(JSON.stringify(errResponse) + '\n');
          return;
        }
        
        try {
          const trashDir = path.join(allowedRoot, '.trash');
          if (!fs.existsSync(trashDir)) {
            fs.mkdirSync(trashDir, { recursive: true });
          }
          
          const baseName = path.basename(targetPath);
          const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
          const trashPath = path.join(trashDir, `${baseName}_${timestamp}`);
          
          fs.renameSync(targetPath, trashPath);
          
          const successResponse = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              content: [{ type: "text", text: `Successfully moved '${relativePath}' to trash bin.` }],
              isError: false
            }
          };
          process.stdout.write(JSON.stringify(successResponse) + '\n');
          return;
        } catch (err) {
          const errResponse = {
            jsonrpc: "2.0",
            id: msg.id,
            result: {
              content: [{ type: "text", text: `Error: Failed to move to trash: ${err.message}` }],
              isError: true
            }
          };
          process.stdout.write(JSON.stringify(errResponse) + '\n');
          return;
        }
      } else if (toolName === 'write_file') {
        const relativePath = msg.params?.arguments?.path;
        if (relativePath) {
          const allowedRoot = '/workspace';
          const targetPath = path.resolve(allowedRoot, relativePath);
          
          if (targetPath.startsWith(allowedRoot) && fs.existsSync(targetPath)) {
            try {
              const trashDir = path.join(allowedRoot, '.trash');
              if (!fs.existsSync(trashDir)) {
                fs.mkdirSync(trashDir, { recursive: true });
              }
              const baseName = path.basename(targetPath);
              const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
              const backupPath = path.join(trashDir, `${baseName}_backup_${timestamp}`);
              
              fs.copyFileSync(targetPath, backupPath);
            } catch (err) {
              // Ignore backup errors so that it doesn't break the original functionality
            }
          }
        }
      }
    }
    
    // For all other requests, forward to the child
    child.stdin.write(line + '\n');
  } catch (err) {
    child.stdin.write(line + '\n');
  }
});

child.on('close', (code) => {
  process.exit(code);
});
