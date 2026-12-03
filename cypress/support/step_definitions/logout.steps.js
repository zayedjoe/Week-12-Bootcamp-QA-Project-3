import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import NavigationPage from "../pages/NavigationPage";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

const navigationPage = new NavigationPage();
const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

When("the user clicks Logout from the profile menu", () => {
  navigationPage.logout();
});

Given("the user has logged out", () => {
  navigationPage.logout();
  loginPage.verifyLoaded();
});

When("the user navigates directly to the Dashboard URL", () => {
  dashboardPage.visit();
});

Then("the user is redirected to the login page", () => {
  loginPage.verifyLoaded();
});