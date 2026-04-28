'use strict';

/**
 * Plugin entry point.
 * This function will be called by the PluginManager during boot.
 * @param {Object} app - Express application instance
 */
module.exports = function(app) {
  // console.log('[Example Plugin] Initialization hook triggered!');
  
  // Anda bisa mendaftarkan middleware global, event listener, dll di sini.
  // app.use((req, res, next) => {
  //   req.examplePluginVar = 'Hello from Plugin';
  //   next();
  // });
};
