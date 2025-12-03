         ///////  part one 1 /////
 const path = require("node:path")
const fs = require("node:fs")
const filePath = path.resolve('./Data.txt')
const startTime = Date.now()
const result =fs.readFileSync(filePath, {encoding:"utf-8"})
console.log({result})
console.log({endDate : Date.now()- startTime}) 


         ////// part one 2 //////

const path = require("node:path")
const fs = require("node:fs")
const frontendPath = path.resolve('./Data.txt')
const backendPath=path.resolve('./back.txt')
const readStream = fs.createReadStream(frontendPath , {encoding:"utf-8"})
const writeStream = fs.createWriteStream(backendPath) 
readStream.on('data' , (chunk)=>{
console.log("=========");

 console.log(chunk);
writeStream.write(chunk)
console.log("=========");

})

            /////////part one 3 //////
const {createZip} = require('node:zlib')
const path = require("node:path")
const fs = require("node:fs")
const frontendPath = path.resolve('./Data.txt')
const backendPath=path.resolve('./back.txt.gz')
const readStream = fs.createReadStream('Data.txt');
const writeStream = fs.createWriteStream('back.txt.gz');
const zip =createZip()
readStream.pipe(zip).pipe(writeStream); 



           ///////// part two //////////
           // Part 2: Simple CRUD Operations Using HTTP
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const USERS_FILE = path.join(__dirname, 'users.json');

// Initialize users.json file if it doesn't exist
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify({ users: [] }, null, 2));
}

// Helper function to read users from file
function readUsers() {
  const data = fs.readFileSync(USERS_FILE, 'utf8');
  return JSON.parse(data);
}

// Helper function to write users to file
function writeUsers(data) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
}

// Helper function to parse request body
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(error);
      }
    });
  });
}

// Create HTTP server
const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // Set response headers
  res.setHeader('Content-Type', 'application/json');

  try {
    // POST /user - Add new user
    if (method === 'POST' && url === '/user') {
      const newUser = await parseBody(req);
      const data = readUsers();

      // Check if email already exists
      const emailExists = data.users.some(user => user.email === newUser.email);
      if (emailExists) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Email already exists' }));
        return;
      }

      // Add ID to new user
      newUser.id = data.users.length > 0 
        ? Math.max(...data.users.map(u => u.id)) + 1 
        : 1;

      data.users.push(newUser);
      writeUsers(data);

      res.statusCode = 201;
      res.end(JSON.stringify({ 
        message: 'User added successfully', 
        user: newUser 
      }));
    }
    
    // PATCH /user/:id - Update user
    else if (method === 'PATCH' && url.startsWith('/user/')) {
      const userId = parseInt(url.split('/')[2]);
      const updates = await parseBody(req);
      const data = readUsers();

      const userIndex = data.users.findIndex(user => user.id === userId);
      if (userIndex === -1) {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'User not found' }));
        return;
      }

      // Update user properties
      if (updates.name) data.users[userIndex].name = updates.name;
      if (updates.age) data.users[userIndex].age = updates.age;
      if (updates.email) {
        // Check if new email already exists for another user
        const emailExists = data.users.some(
          user => user.email === updates.email && user.id !== userId
        );
        if (emailExists) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: 'Email already exists' }));
          return;
        }
        data.users[userIndex].email = updates.email;
      }

      writeUsers(data);

      res.statusCode = 200;
      res.end(JSON.stringify({ 
        message: 'User updated successfully', 
        user: data.users[userIndex] 
      }));
    }
    
    // DELETE /user/:id - Delete user
    else if (method === 'DELETE' && url.startsWith('/user/')) {
      const userId = parseInt(url.split('/')[2]);
      const data = readUsers();

      const userIndex = data.users.findIndex(user => user.id === userId);
      if (userIndex === -1) {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'User not found' }));
        return;
      }

      const deletedUser = data.users.splice(userIndex, 1)[0];
      writeUsers(data);

      res.statusCode = 200;
      res.end(JSON.stringify({ 
        message: 'User deleted successfully', 
        user: deletedUser 
      }));
    }
    
    // GET /user - Get all users
    else if (method === 'GET' && url === '/user') {
      const data = readUsers();

      res.statusCode = 200;
      res.end(JSON.stringify({ 
        count: data.users.length,
        users: data.users 
      }));
    }
    
    // GET /user/:id - Get user by ID
    else if (method === 'GET' && url.startsWith('/user/')) {
      const userId = parseInt(url.split('/')[2]);
      const data = readUsers();

      const user = data.users.find(user => user.id === userId);
      if (!user) {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'User not found' }));
        return;
      }

      res.statusCode = 200;
      res.end(JSON.stringify({ user }));
    }
    
    // Route not found
    else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: 'Route not found' }));
    }
  } catch (error) {
    res.statusCode = 500;
    res.end(JSON.stringify({ error: 'Internal server error', details: error.message }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});



3
                    /////////// part three ///////
                    /* Node.js Internals

## 1. What is the Node.js Event Loop? (0.5 Grade)

The Node.js Event Loop is a mechanism that allows Node.js to perform non-blocking I/O operations despite JavaScript being single-threaded. It continuously checks for and executes callbacks from the event queue.

**How it works:**
- The Event Loop runs in phases (timers, pending callbacks, poll, check, close callbacks)
- It processes events and executes callbacks in each phase
- This allows Node.js to handle thousands of concurrent connections without creating threads for each one
- It's what makes Node.js asynchronous and efficient

---

## 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)

**Libuv** is a multi-platform C library that provides Node.js with:
- The Event Loop implementation
- Asynchronous I/O operations
- Thread pool management
- File system operations
- Network operations

**Its role:**
- Abstracts platform-specific operations (Windows vs Unix/Linux)
- Manages the thread pool for blocking operations
- Handles all async operations like file I/O, DNS lookups, and network requests
- Provides the foundation for Node.js's non-blocking architecture

---

## 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)

Node.js handles asynchronous operations through a combination of:

**For I/O operations:**
1. When an async operation is initiated, Node.js delegates it to Libuv
2. Libuv uses the OS's native async mechanisms (epoll, kqueue, IOCP)
3. A callback is registered to be executed when the operation completes
4. When complete, the callback is placed in the event queue
5. The Event Loop picks it up and executes it

**For CPU-intensive operations:**
1. Libuv's thread pool (default 4 threads) handles operations like:
   - File system operations (fs.readFile)
   - DNS lookups (dns.lookup)
   - Crypto operations
   - Compression
2. These operations run in worker threads to avoid blocking the main thread
3. Results are returned via callbacks to the event loop

---

## 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)

**Call Stack:**
- LIFO (Last In, First Out) data structure
- Tracks function execution in JavaScript
- When a function is called, it's pushed onto the stack
- When it returns, it's popped off
- Synchronous operations execute here

**Event Queue (Callback Queue):**
- FIFO (First In, First Out) data structure
- Holds callbacks from completed async operations
- Waits for the call stack to be empty
- Contains callbacks from timers, I/O operations, etc.

**Event Loop:**
- Constantly monitors both the Call Stack and Event Queue
- When the Call Stack is empty, it takes callbacks from the Event Queue and pushes them to the Call Stack for execution
- Orchestrates the execution flow between sync and async operations

**Flow:**
```
1. Execute synchronous code (Call Stack)
2. Register async operations with callbacks
3. Async operations complete → callbacks go to Event Queue
4. Event Loop checks: Is Call Stack empty?
5. If yes → Move callback from Event Queue to Call Stack
6. Execute callback
7. Repeat
```

---

## 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)

**Thread Pool:**
- Managed by Libuv
- Default size: 4 threads
- Used for operations that can't be done asynchronously by the OS:
  - File system operations (fs module)
  - DNS lookups (dns.lookup)
  - CPU-intensive crypto operations
  - Compression/decompression (zlib)

**How to set the thread pool size:**

```javascript
// Set before running your application
process.env.UV_THREADPOOL_SIZE = 8;

// Or via command line:
// UV_THREADPOOL_SIZE=8 node app.js
```

**Important notes:**
- Must be set before any operations use the thread pool
- Maximum recommended: 128 threads
- More threads = more memory consumption
- Optimal size depends on your workload and system resources

---

## 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)

**Non-Blocking Code (Preferred):**
- Uses asynchronous APIs with callbacks, Promises, or async/await
- Doesn't block the Event Loop
- Allows other operations to execute while waiting
- Example:
```javascript
// Non-blocking
fs.readFile('file.txt', (err, data) => {
  console.log(data);
});
console.log('This runs immediately');
```

**Blocking Code:**
- Uses synchronous APIs (methods ending with 'Sync')
- Blocks the Event Loop until operation completes
- No other code can execute during this time
- Example:
```javascript
// Blocking
const data = fs.readFileSync('file.txt');
console.log(data);
console.log('This waits for file read');
```

**How Node.js Handles Each:**

1. **Non-Blocking:**
   - Operation is offloaded to Libuv
   - Main thread continues executing
   - Callback executes when operation completes

2. **Blocking:**
   - Main thread waits for operation to complete
   - Event Loop is frozen
   - Server can't handle other requests during this time
   - Should be avoided in production except for initialization

**Best Practice:** Always use asynchronous/non-blocking operations in production code to maintain high performance and responsiveness.*/