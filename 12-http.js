// const http = require('http')

// const { version } = require("react")

// const server = http.createServer((req, res) => {
//   //   if (req.url === '/') {
//   //     res.end('Welcome to our home page')
//   //   }
//   //   if (req.url === '/about') {
//   //     res.end('Here is our short history')
//   //   }
//   //   res.end(`
//   //   <h1>Oops!</h1>
//   // <p>We can't seem to find the page you are looking for</p>
//   // <a href="/">back home</a>
//   //   `)
//   // ###################################
//   // ###################################
//   //
//   //  IF YOU GET ERRORS WHILE USING ABOVE SETUP,
//   // SWITCH TO IF, ELSE IF, ELSE (BELOW)
//   // WE COVER THE CAUSE, LATER IN EXPRESS TUTORIAL
//   if (req.url === '/') {
//     res.end('Welcome to our home page')
//   } else if (req.url === '/about') {
//     res.end('Here is our short history')
//   } else {
//     res.end(`
//     <h1>Oops!</h1>
//     <p>We can't seem to find the page you are looking for</p>
//     <a href="/">back home</a>
//     `)
//   }
// })

// server.listen(5000)





// const { log } = require('console');
// const http = require('http');
// const server = http.createServer((req,res) => {
//  if(req.url === '/'){
//   res.end('Welcome to our home page')
//  }
//  if(req.url === '/about'){
//   res.end('here is our short history')
//  }
//  res.end(`
//   <h1>Oops!</h1>
//   <p>We can't seem to find the page you are looking for</p>
//   <a href="/"> back home</a>`)
// })

// server.listen(5000)


// npm - global command, comes with Node
// npm --version

// local dependency - use it only in this particular Project 
// npm i <packageName>
// sudo npm install -g <packageName> (mac)


// package.json - manifest file (stores imporatnt info about project/package)
// manual approach (create package.json in the ShadowRoot, create properties etc)
// npm initial(step by step press enter to skip)
// npm init -y (everything default)


// const _ = require('lodash')

// const items = [1,[2,[3,[4]]]]
// const newItems = _.flattenDeep(items)
// console.log(newItems)

const lodash = require("lodash");

const a = [1, [2, [3, [4, [5]]]]];
console.log(lodash.flattenDeep(a));