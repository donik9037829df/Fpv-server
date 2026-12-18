'use strict';

const { PeerServer } = require('peer');

const port = Number(process.env.PORT || 10000);
const server = PeerServer({
  port,
  path: '/',
  key: 'peerjs',
  proxied: true,
  allow_discovery: false,
  expire_timeout: 5000,
  alive_timeout: 60000,
});

server.on('connection', (client) => {
  console.log('[PeerJS] connected:', client.getId());
});

server.on('disconnect', (client) => {
  console.log('[PeerJS] disconnected:', client.getId());
});

console.log(`[PeerJS] signaling server started on port ${port}`);
