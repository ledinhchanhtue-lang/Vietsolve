/**
 * Next loads the next page from a text file (/services.txt) when the site is exported. If that
 * request fails (weak signal), Next 15.5 sends the browser to the text file itself and the
 * visitor reads raw data. This sends them to the page (/services) instead.
 *
 * The build stops if Next no longer contains the line: check then whether Next fixed it, and
 * remove this file and its rule in next.config.mjs if so.
 */
const wrong = "flightData: url.toString()"

module.exports = function pageDataFallback(source) {
  if (source.split(wrong).length !== 2)
    throw new Error("page-data-fallback: Next has changed, see scripts/page-data-fallback.cjs")
  // doMpaNavigation is Next's own helper in the same file; it takes ".txt" off the address.
  return source.replace(wrong, "flightData: doMpaNavigation(url.toString()).flightData")
}
