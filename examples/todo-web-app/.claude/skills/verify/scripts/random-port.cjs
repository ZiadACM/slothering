// The app always asks for port 3000. Loaded with "node --require", this gives the
// test copy a free port instead, so the check works while the real app is open.
const net = require('net');
const listen = net.Server.prototype.listen;
net.Server.prototype.listen = function (port, ...rest) {
    this.once('listening', () => console.log(`VERIFY_PORT=${this.address().port}`));
    return listen.call(this, port === 3000 ? 0 : port, ...rest);
};
