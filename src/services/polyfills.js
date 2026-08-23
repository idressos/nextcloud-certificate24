/**
 * @copyright Copyright (c) 2026, AVIET.
 *
 * @license AGPL-3.0
 *
 * This code is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License, version 3,
 * as published by the Free Software Foundation.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License, version 3,
 * along with this program. If not, see <http://www.gnu.org/licenses/>
 */

// The PDF renderer used by the Certificate24 web components calls
// "Promise.withResolvers", which is only available in Chrome/Edge 119+,
// Firefox 121+ and Safari 17.4+. On older browsers the external bundle loads
// but then throws while rendering, which surfaces as an unhelpful error when
// selecting a signature position or signing a document.
//
// Install a spec-compatible polyfill so those browsers keep working.
if (typeof Promise.withResolvers !== 'function') {
	Object.defineProperty(Promise, 'withResolvers', {
		configurable: true,
		writable: true,
		value: function withResolvers() {
			let resolve
			let reject
			// Use "this" so subclasses of Promise keep working.
			const promise = new this((res, rej) => {
				resolve = res
				reject = rej
			})
			return { promise, resolve, reject }
		},
	})
}
