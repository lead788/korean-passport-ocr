'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	recognizePassport: { path: "/rest/ocr_identi3", method: "POST" },
};

/** 여권 텍스트 추출 */
function recognizePassport(input, options) {
	return request(OPS.recognizePassport, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		recognizePassport: bind(recognizePassport),
	};
}

module.exports = recognizePassport;
module.exports.default = recognizePassport;
Object.assign(module.exports, { recognizePassport, createClient, ApickError });
