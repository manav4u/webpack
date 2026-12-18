"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const dir = options.output.path;
		const file = fs.readdirSync(dir).find((name) => name.endsWith(".css"));
		const css = fs.readFileSync(path.join(dir, file), "utf8");

		// The invalid shorthand stays as written, and a valid one still folds.
		expect(css).toContain(".a{font:16px/bogus serif;line-height:2}");
		expect(css).toContain("font:16px/2 serif");
		expect(css).toContain("font:italic 16px/2 serif");
	}
};
