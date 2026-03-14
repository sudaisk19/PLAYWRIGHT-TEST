what is page:  in selenium we made object for driver but in 

playwright by default headless mode me chalata hai issiliye browser chalta howa nahi nazar  aya 

if no id of a locator  we can pick .class even if we have multiple places  it will work but not on selenium for that we go with css selector



assignment:
search page test cases  then booking form then to booking validation by order id or other thing 
->dropdown locator  kese hande karenge : documnetation  se dekhna hai 
->datepciker me direct fill bhi chalega
->end to end test from login to logout withbooking single method test 

## Playwright Commands Reference

| Task | Command |
| :--- | :--- |
| **Run all tests (Headless)** | `npx playwright test` |
| **Run in Headed mode** | `npx playwright test --headed` |
| **Run a single test file** | `npx playwright test <file-path>` |
| **Run on specific browser** | `npx playwright test --project=<browser>` |
| **Single test run (by name)** | `npx playwright test -g "test name"` |
| **Open UI Mode** (Visual) | `npx playwright test --ui` |
| **Debug Mode** | `npx playwright test --debug` |
| **Show Test Report** | `npx playwright show-report` |

### Examples:
- **Headed single file:** `npx playwright test tests/Login.spec.js --headed`
- **Specific browser:** `npx playwright test --project=chromium`
- **Specific browser headless:** `npx playwright test --project=chromium`