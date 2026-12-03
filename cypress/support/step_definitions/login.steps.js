import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

Given("the user is on the login page", () => {
  loginPage.visit();
});

When("the user logs in with username {string} and password {string}", (username, password) => {
  loginPage.login(username, password);
});

Then("the user is redirected to the Dashboard page", () => {
  dashboardPage.verifyLoaded();
});

Then("the error message {string} is displayed", (message) => {
  loginPage.verifyErrorMessage(message);
});