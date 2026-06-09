#!/usr/bin/env node
'use strict';

// Try obfuscated dist/ first, fall back to src/ for development
try {
  require('../dist/main.js');
} catch {
  require('../src/main.js');
}
