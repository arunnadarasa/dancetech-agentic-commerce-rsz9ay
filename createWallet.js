require('dotenv').config();
const https = require('https');

const PRIVY_APP_ID = process.env.PRIVY_APP_ID;
const PRIVY_APP_SECRET = process.env.PRIVY_APP_SECRET;

if (!PRIVY_APP_ID || !PRIVY_APP_SECRET) {
  console.error('PRIVY_APP_ID and PRIVY_APP_SECRET must be set in environment variables');
  process.exit(1);
}

const auth = Buffer.from(`${PRIVY_APP_ID}:${PRIVY_APP_SECRET}`).toString('base64');

const data = JSON.stringify({
  chain_type: 'ethereum',
  policy: {
    version: 'v1',
    statements: [
      {
        permissions: ['eth_sendTransaction'],
        resources: ['*'],
        limit: {
          amount: '0.1',
          currency: 'ETH'
        }
      }
    ]
  }
});

const options = {
  hostname: 'api.privy.io',
  port: 443,
  path: '/v1/wallets',
  method: 'POST',
  headers: {
    'Authorization': `Basic ${auth}`,
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  let responseData = '';

  res.on('data', (chunk) => {
    responseData += chunk;
  });

  res.on('end', () => {
    try {
      const wallet = JSON.parse(responseData);
      console.log(`Wallet created with address: ${wallet.address}`);
    } catch (error) {
      console.error('Error parsing response:', error.message);
      console.error('Response data:', responseData);
    }
  });
});

req.on('error', (error) => {
  console.error('Error creating wallet:', error.message);
});

req.write(data);
req.end();