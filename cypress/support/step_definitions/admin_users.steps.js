import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import NavigationPage from "../pages/NavigationPage";
import AdminUsersPage from "../pages/AdminUsersPage";

const navigationPage = new NavigationPage();
const adminUsersPage = new AdminUsersPage();

const searchUsername = (username) => adminUsersPage.searchByUsername(username);

Given("the user opens Admin > User Management > Users", () => {
  navigationPage.openMenu("Admin");
  adminUsersPage.verifyLoaded();
});

Given("the user has searched for username {string}", searchUsername);
When("the user searches for username {string}", searchUsername);

Then("the result list contains a user with username {string}", (username) => {
  adminUsersPage.verifyUserInResults(username);
});

Then("the message {string} is displayed", (message) => {
  adminUsersPage.verifyMessage(message);
});

When("the user clicks the Reset button", () => {
  adminUsersPage.reset();
});

Then("the Username filter is cleared", () => {
  adminUsersPage.verifyUsernameFilterCleared();
});