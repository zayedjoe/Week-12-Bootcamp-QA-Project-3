class AdminUsersPage {
  elements = {
    usernameInput: () =>
      cy.contains("label", "Username").parents(".oxd-input-group").find("input"),
    searchButton: () => cy.contains("button", "Search"),
    resetButton: () => cy.contains("button", "Reset"),
    resultTable: () => cy.get(".oxd-table-body"),
  };

  verifyLoaded() {
    cy.url().should("include", "/admin/viewSystemUsers");
  }

  searchByUsername(username) {
    this.elements.usernameInput().clear().type(username);
    this.elements.searchButton().click();
  }

  verifyUserInResults(username) {
    this.elements.resultTable().should("contain.text", username);
  }

  verifyMessage(message) {
    cy.contains(message).should("be.visible");
  }

  reset() {
    this.elements.resetButton().click();
  }

  verifyUsernameFilterCleared() {
    this.elements.usernameInput().should("have.value", "");
  }
}

export default AdminUsersPage;