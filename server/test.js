const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.nexchatpro-cluster.eovxpj1.mongodb.net",
  (err, addresses) => {
    if (err) {
      console.error(err);
    } else {
      console.log(addresses);
    }
  }
);