'use strict';

const path = require('path');
const { writeExports } = require('./extract-i18n-lib.js');

writeExports({
    html: path.join(__dirname, '..', 'deduplicator.html'),
    format: 'inline-js',
    dataVar: 'I18N_DEDUPLICATOR_DATA',
});
