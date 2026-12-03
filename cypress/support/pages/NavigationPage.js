class NavigationPage {
  elements = {
    sideMenuItem: (name) => cy.contains(".oxd-main-menu-item", name),
    userDropdown: () => cy.get(".oxd-userdropdown-tab"),
    logoutLink: () => cy.contains(".oxd-userdropdown-link", "Logout"),
  };

  openMenu(name) {
    this.elements.sideMenuItem(name).click();
  }

  logout() {
    this.elements.userDropdown().click();
    this.elements.logoutLink().click();
  }
}

export default NavigationPage;