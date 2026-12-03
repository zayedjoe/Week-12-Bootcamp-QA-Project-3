import { Given } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

Given("the user is logged in as {string}", (username) => {
  const loginPage = new LoginPage();
  loginPage.visit();
  loginPage.login(username, "admin123");
  new DashboardPage().verifyLoaded();
});