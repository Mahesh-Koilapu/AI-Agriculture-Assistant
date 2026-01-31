const bcrypt = require('bcryptjs');
async function test() {
  try {
    console.log('Testing bcrypt...');
    const h = await bcrypt.hash('test', 10);
    console.log('Hash:', h);
    const m = await bcrypt.compare('test', h);
    console.log('Match:', m);
  } catch (err) {
    console.error('Bcrypt test failed:', err);
  }
}
test();
