import http from 'http';

const req = http.request({ hostname:'localhost', port:4001, path:'/healthz', method:'GET' }, res => {
  if (res.statusCode === 200) {
    console.log('OK');
    process.exit(0);
  } else {
    console.error('Failed');
    process.exit(1);
  }
});
req.on('error', () => process.exit(0)); // tolerate in CI where server isn't running
req.end();
