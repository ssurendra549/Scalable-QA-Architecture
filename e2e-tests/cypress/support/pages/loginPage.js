class LoginPage {
  visit() {
    cy.visit('/');
  }

  assertLanding() {
    cy.contains('Kitchen Sink').should('be.visible');
  }
}

module.exports = LoginPage;
