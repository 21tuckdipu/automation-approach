Here is a **clean summarized version you can keep as notes** for your **Playwright / Automation framework naming conventions**. I organized it so it’s **easy to revise later**.

---

# Automation Framework Naming Conventions (Quick Notes)

## 1. Constants

Use **UPPER_SNAKE_CASE**

Example:

```javascript
const BASE_URL = "https://example.com";
const API_TIMEOUT = 5000;
const MAX_RETRY = 3;
```

Rule:
Used for values that **never change**.

---

# 2. Variables

Use **camelCase**

Example:

```javascript
let userName = "Dipu";
let userEmail = "dipu@gmail.com";
let userPassword = "123456";
```

Rule:

* No spaces
* No snake_case
* Use camelCase

---

# 3. Functions

Use **camelCase**

Example:

```javascript
function createUser() {}
function generateFakeEmail() {}
function loginUser() {}
```

Rule:
Function names should **describe the action**.

---

# 4. Classes

Use **PascalCase**

Example:

```javascript
class LoginPage {}
class UserRegistrationPage {}
class ApiClient {}
```

Rule:

* Every word starts with capital letter
* Used for **Page Objects, Utilities, Services**

---

# 5. File Naming

Use **lowercase + dot naming**

Example:

Page objects:

```
login.page.ts
registration.page.ts
dashboard.page.ts
```

Test files:

```
login.spec.ts
registration.spec.ts
checkout.spec.ts
```

Utilities:

```
fakerData.util.ts
apiClient.util.ts
dateHelper.util.ts
```

---

# 6. Folder Naming

Use **lowercase simple names**

Example:

```
pages
tests
utils
fixtures
components
test-data
```

Avoid:

```
PageObjects
Pages
page-objects
```

---

# 7. Locator Naming

Use **elementName + elementType**

Example:

```javascript
loginButton
emailInput
passwordInput
searchTextbox
countryDropdown
```

Rule:

```
elementName + elementType
```

---

# 8. Page Object Methods

Method names should represent **user actions**.

Example:

```javascript
async fillUserName(name)
async clickSignUpButton()
async loginUser(email, password)
```

Avoid generic names like:

```
click()
handle()
doAction()
```

---

# 9. Test Naming

Tests should be **human readable**.

Example:

```javascript
test("TC-001 user should register successfully")
test("TC-002 user cannot login with invalid password")
```

Rule:

```
TC-ID + test description
```

---

# 10. Utility Naming

Name utilities based on **their purpose**.

Example:

```
fakerData.util.ts
apiClient.util.ts
dateHelper.util.ts
```

Avoid:

```
helper.ts
common.ts
stuff.ts
```

---

# 11. Avoid Generic Page Classes

Bad:

```
Page
PageObject
Page1
```

Good:

```
LoginPage
UserRegistrationPage
DashboardPage
```

---

# 12. Avoid Overloaded BasePage (God Object)

Bad structure:

```
BasePage
 ├ login()
 ├ searchProduct()
 ├ checkout()
```

Good structure:

```
BasePage
 ├ goto()
 ├ waitForPageLoad()
 ├ getLocator()
```

Feature actions stay inside **specific pages**.

---

# 13. Variable Naming Consistency

Bad:

```
UserEmail
user_email
useremail
```

Good:

```
userEmail
userName
userPassword
```

Always use **camelCase**.

---

# Golden Rule for Naming

Good naming should answer:

1. What page is this?
2. What element is this?
3. What user action does it perform?

Example:

```javascript
class LoginPage {

  emailInput
  passwordInput
  loginButton

  async loginUser() {}

}
```

Anyone reading the code **understands instantly**.

---

# Example Clean Playwright Framework Structure

```
tests
   login.spec.ts
   registration.spec.ts

pages
   login.page.ts
   registration.page.ts

components
   form.component.ts

fixtures
   test.fixture.ts

utils
   fakerData.util.ts
   apiClient.util.ts

test-data
   users.json
```

---

# Quick Final Rules

| Item      | Naming Style       |
| --------- | ------------------ |
| Constants | UPPER_SNAKE_CASE   |
| Variables | camelCase          |
| Functions | camelCase          |
| Classes   | PascalCase         |
| Files     | login.page.ts      |
| Locators  | loginButton        |
| Tests     | TC-001 description |
| Folders   | lowercase          |

---

If you want, I can also give you **one extremely valuable note page for Playwright frameworks**:

**"10 architecture rules that make automation frameworks scalable (used by senior QA engineers)"**

These rules **prevent frameworks from breaking after 1 year of growth**.
