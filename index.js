/**
 * Vercel serverless entry point — thin wrapper only.
 * The real app lives in ../server.js (same file that runs locally with
 * `node server.js`). Vercel only turns files under api/ into functions,
 * so this file just re-exports it.
 */
'use strict';
module.exports = require('../server.js');
