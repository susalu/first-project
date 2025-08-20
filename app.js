const http = require("http");
const url = require("url");

const quotes = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Innovation distinguishes between a leader and a follower. - Steve Jobs",
  "Life is what happens when you're busy making other plans. - John Lennon",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "The way to get started is to quit talking and begin doing. - Walt Disney",
  "If you set your goals ridiculously high and it's a failure, you will fail above everyone else's success. - James Cameron",
];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");

  if (pathname === "/quote" && req.method === "GET") {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ quote: randomQuote }));
  } else if (pathname === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });

    const htmlResponse = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Quote Generator</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            text-align: center; 
            padding: 50px; 
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            min-height: 100vh;
            margin: 0;
          }
          .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          h1 { 
            color: #2c3e50; 
            margin-bottom: 10px;
          }
          p {
            color: #7f8c8d;
            margin-bottom: 30px;
          }
          .quote-box {
            font-size: 24px;
            margin: 30px 0;
            padding: 30px;
            background: #f8f9fa;
            border-left: 5px solid #3498db;
            border-radius: 5px;
            text-align: center;
          }
          .btn {
            display: inline-block;
            padding: 12px 24px;
            background: #3498db;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            font-weight: bold;
            margin: 10px;
            cursor: pointer;
            border: none;
            transition: background 0.3s;
          }
          .btn:hover {
            background: #2980b9;
          }
          .instructions {
            margin-top: 40px;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 5px;
            text-align: left;
          }
          code {
            background: #2c3e50;
            color: white;
            padding: 2px 5px;
            border-radius: 3px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Welcome to the Quote Generator</h1>
          <p>Get inspired with a random quote from famous personalities</p>
          
          <div class="quote-box" id="quoteDisplay">
            Click the button to generate a quote!
          </div>
          
          <button class="btn" onclick="getQuote()">Generate Quote</button>
          <a class="btn" href="/quote" target="_blank">Get Quote as JSON</a>
          
         
        </div>
        
        <script>
          async function getQuote() {
            try {
              const response = await fetch('/quote');
              const data = await response.json();
              document.getElementById('quoteDisplay').textContent = data.quote;
            } catch (error) {
              document.getElementById('quoteDisplay').textContent = 
                'Failed to get quote. Please try again.';
            }
          }
        </script>
      </body>
    </html>
    `;

    res.end(htmlResponse);
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(`
      <html>
        <head>
          <title>404 - Page Not Found</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              text-align: center; 
              padding: 50px; 
              background: #f8f9fa;
            }
            h1 { color: #e74c3c; }
          </style>
        </head>
        <body>
          <h1>404 - Page Not Found</h1>
          <p>The page you're looking for doesn't exist.</p>
          <a href="/">Go back to home</a>
        </body>
      </html>
    `);
  }
});

const port = 3000;

server.listen(port, () => {
  console.log(`Quote generator server running at http://localhost:${port}`);
  console.log(`Press Ctrl+C to stop the server`);
});
