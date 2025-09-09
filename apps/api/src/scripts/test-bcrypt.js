const bcrypt = require('bcrypt');

async function testBcrypt() {
  const password = 'admin123';
  const hash = '$2b$10$ndp/FRzp6AodzkI.aRm7LO2KwHiszQ03qY8mjr.Q6txVgmAzVaTS6';
  
  console.log('Password:', password);
  console.log('Hash:', hash);
  
  const isValid = await bcrypt.compare(password, hash);
  console.log('Is valid:', isValid);
  
  // Test with a new hash
  const newHash = await bcrypt.hash(password, 10);
  console.log('New hash:', newHash);
  
  const isNewValid = await bcrypt.compare(password, newHash);
  console.log('Is new valid:', isNewValid);
}

testBcrypt();
