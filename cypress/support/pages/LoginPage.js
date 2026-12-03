class LoginPage {
    verifyLoaded() {
    cy.url().should("include", "/auth/login");
    this.elements.username().should("be.visible");
  }
  elements = {
    username: () => cy.get('input[name="username"]'),
    password: () => cy.get('input[name="password"]'),
    submit: () => cy.get('button[type="submit"]'),
    alertError: () => cy.get(".oxd-alert-content-text"),
    fieldError: () => cy.get(".oxd-input-field-error-message"),
  };

  visit() {
    cy.visit("/web/index.php/auth/login");
  }

  login(username, password) {
    if (username) this.elements.username().type(username);
    if (password) this.elements.password().type(password);
    this.elements.submit().click();
  }

  verifyErrorMessage(message) {
    const target = message === "Required" ? this.elements.fieldError : this.elements.alertError;
    target().should("contain.text", message);
  }

    
}

export default LoginPage;