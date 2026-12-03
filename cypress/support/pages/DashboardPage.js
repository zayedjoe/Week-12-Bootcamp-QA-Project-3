class DashboardPage {
  verifyLoaded() {
    cy.url().should("include", "/dashboard");
    cy.get(".oxd-topbar-header-breadcrumb").should("contain.text", "Dashboard");
  }
    visit() {
    cy.visit("/web/index.php/dashboard/index");
  }
}

export default DashboardPage;