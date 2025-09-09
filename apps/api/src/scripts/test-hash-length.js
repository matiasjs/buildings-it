const bcrypt = require('bcrypt');

async function testHashLength() {
  const password = 'admin123';
  const hash = await bcrypt.hash(password, 10);
  
  console.log('Password:', password);
  console.log('Hash:', hash);
  console.log('Hash length:', hash.length);
  
  // Test the hash
  const isValid = await bcrypt.compare(password, hash);
  console.log('Is valid:', isValid);
}

testHashLength();
