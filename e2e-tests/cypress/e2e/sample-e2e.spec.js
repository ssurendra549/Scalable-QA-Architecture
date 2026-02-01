const LoginPage = require('../support/pages/loginPage');

describe('Example E2E - Login (Page Object)', () => {
  it('shows the example page and uses a page object', () => {
    const login = new LoginPage();
    login.visit();
    login.assertLanding();
  });
});
