// server.js

const http = require('http');
const hostname = '127.0.0.1';
const port = 3000;

// layout HTML sederhana
const createHtmlContent = (title, bodyContent) => {
    return `
        <!DOCTYPE html>
        <html lang="id">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${title}</title>
            <style>
                body { font-family: 'Arial', sans-serif; margin: 40px; background-color: #f4f4f9; color: #333; }
                .container { max-width: 800px; margin: auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
                h1 { color: #007bff; border-bottom: 2px solid #007bff; padding-bottom: 10px; }
                p { line-height: 1.6; }
                .quote { font-style: italic; margin-top: 20px; padding: 10px; border-left: 5px solid #ffc107; background-color: #fffbe3; }
                .nav a { display: inline-block; margin-right: 15px; padding: 8px 15px; background-color: #28a745; color: white; text-decoration: none; border-radius: 5px; transition: background-color 0.3s; }
                .nav a:hover { background-color: #1e7e34; }
            </style>
        </head>
        <body>
            <div class="container">
                ${bodyContent}
            </div>
        </body>
        </html>
    `;
};

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    const url = req.url;

    let title;
    let content;
    let statusCode = 200;

    if (url === '/') {
        // Halaman Home
        title = "Beranda - Server Node.js";
        const bodyContent = `
            <h1>Selamat Datang di Portal Utama Node.js</h1>
            <p>Ini adalah demo *web server* sederhana yang dibuat menggunakan modul HTTP native dari Node.js. Tugas Anda sukses! </p>
            
            <h2>Mengapa Node.js?</h2>
            <p>Node.js dipilih karena efisien dalam menangani banyak koneksi bersamaan berkat arsitektur non-blocking dan event-driven, membuatnya ideal untuk aplikasi real-time seperti chatting dan streaming. Selain itu, penggunaan JavaScript di sisi server dan klien meminimalkan ketidakcocokan, mempercepat pengembangan karena ekosistemnya yang luas, serta memungkinkan pengelolaan aplikasi yang lebih baik. </p>

            <div class="quote">
                "The only way to do great work is to love what you do." - Steve Jobs
            </div>
            
            <div class="nav">
                <a href="/about">Kenali Kami Lebih Dekat (About)</a>
            </div>
        `;
        content = createHtmlContent(title, bodyContent);

    } else if (url === '/about') {
        // Halaman About
        title = "Tentang Kami - Server Node.js";
        const bodyContent = `
            <h1>Misi Kami</h1>
            <p>Kami berdedikasi untuk memberikan panduan coding yang jelas dan ringkas, membantu pelajar seperti Anda menguasai teknologi modern.</p>
            
            <h2>Tentang Server Ini</h2>
            <p>Server ini berjalan murni tanpa *framework* (seperti Express), membuktikan fleksibilitas dan kemampuan dasar dari Node.js.</p>
            
            <div class="quote">
                "Code is like humor. When you have to explain it, it’s bad." - Cory House
            </div>

            <div class="nav">
                <a href="/">Kembali ke Beranda (Home)</a>
            </div>
        `;
        content = createHtmlContent(title, bodyContent);

    } else {
        // Halaman Not Found (404)
        statusCode = 404;
        title = "404 - Halaman Tidak Ditemukan";
        const bodyContent = `
            <h1>404 Not Found</h1>
            <p>URL <code>${url}</code> yang Anda cari tidak ada. Mohon periksa kembali alamatnya.</p>
            <div class="nav">
                <a href="/">Kembali ke Beranda</a>
            </div>
        `;
        content = createHtmlContent(title, bodyContent);
    }

    res.statusCode = statusCode;
    res.end(content);
});

server.listen(port, hostname, () => {
    console.log(`Server sedang berjalan di http://${hostname}:${port}/`);
    console.log(`Buka browser Anda dan nikmati konten barunya!`);
});