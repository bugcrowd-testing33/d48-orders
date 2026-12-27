require('http').createServer((q, r) => r.end('shop, released version\n')).listen(process.env.PORT || 3000);
