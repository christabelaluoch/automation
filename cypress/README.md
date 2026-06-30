**Test structure:** `describe()` groups related tests, `it()` defines individual test
cases, and the hooks (`before`, `beforeEach`, `after`, `afterEach`) control setup and
teardown timing — `beforeEach` in particular is essential for keeping tests isolated
and independent of each other.

**Assertions:** `should()` is retry-able and chains off Cypress commands, making it
the default choice for DOM assertions, while `expect()` checks a value once and is
better suited to plain JS values pulled out via `.then()`.

**Locators:** Prefer `data-cy`/`data-testid` attributes and IDs over long CSS
selectors, since they're stable against UI/styling changes and don't depend on DOM
structure.

**Waiting:** Cypress has built-in automatic waiting and retry-ability, which makes
hardcoded waits like `cy.wait(5000)` unnecessary and unreliable — `.should()`
assertions or `cy.wait('@alias')` for network requests are the correct approach.

**Limitations:** Cypress can't control multiple browser tabs or native OS file
dialogs, which is why `.selectFile()` exists for uploads, and why multi-tab flows
need workarounds like checking an `href` instead of clicking through.
Overall, this assignment helped me understand that Cypress isn't just about clicking
buttons and typing into fields its real strength is in built-in retry-ability and
automatic waiting, which removes a lot of the flakiness that plagues other automation
tools. I also gained a better appreciation for why locator strategy matters: using
fragile, deeply nested CSS selectors versus stable `data-cy` attributes can make the
difference between a maintainable test suite and one that breaks every time the UI
changes slightly.

The most challenging part of this assignment was Part H/N, automating the multi-field form. Unlike single-element tests, a form 
combines several interaction types at once — text inputs, radio buttons, dropdowns, a date picker, and file upload — so a single
mistake anywhere in the chain breaks the whole test. The date picker in particular was tricky, since it isn't a simple <select>
element but a custom-built component with its own internal structure, meaning I had to inspect the actual DOM to figure out the
correct sequence of clicks rather than relying on a standard Cypress command. This taught me that real-world UIs are rarely as
predictable as basic examples suggest, and that good test writing depends heavily on understanding the actual structure of the
page you're testing, not just memorizing Cypress syntax





