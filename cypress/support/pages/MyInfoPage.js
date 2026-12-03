class MyInfoPage {
  elements = {
    header: () => cy.contains("h6", "Personal Details"),
    firstName: () => cy.get('input[name="firstName"]'),
    lastName: () => cy.get('input[name="lastName"]'),
    saveButton: () => cy.get('button[type="submit"]').first(),
    toast: () => cy.get(".oxd-toast"),
  };

  verifyLoaded() {
    cy.url().should("include", "/pim/viewPersonalDetails");
  }

  verifyPersonalDetailsDisplayed() {
    this.elements.header().should("be.visible");
  }

  verifyNameNotEmpty() {
    this.elements.firstName().should("not.have.value", "");
    this.elements.lastName().should("not.have.value", "");
  }

  fillFieldByLabel(label, value) {
    // tunggu form terisi dulu supaya tidak tertimpa data yang dimuat belakangan
    this.elements.firstName().should("not.have.value", "");
    cy.contains("label", label)
      .parents(".oxd-input-group")
      .find("input")
      .clear()
      .type(value);
  }

  clearFirstName() {
    this.elements.firstName().should("not.have.value", "").type("{selectall}{backspace}");
  }

  save() {
    this.elements.saveButton().click();
  }

  verifySuccessMessage() {
    this.elements.toast().should("contain.text", "Success");
  }
}

export default MyInfoPage;