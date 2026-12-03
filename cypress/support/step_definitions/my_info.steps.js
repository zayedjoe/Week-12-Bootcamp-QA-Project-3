import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import NavigationPage from "../pages/NavigationPage";
import MyInfoPage from "../pages/MyInfoPage";

const navigationPage = new NavigationPage();
const myInfoPage = new MyInfoPage();

Given("the user opens the My Info menu", () => {
  navigationPage.openMenu("My Info");
  myInfoPage.verifyLoaded();
});

Then("the Personal Details section is displayed", () => {
  myInfoPage.verifyPersonalDetailsDisplayed();
});

Then("the First Name and Last Name fields are not empty", () => {
  myInfoPage.verifyNameNotEmpty();
});

When("the user changes the Other Id to {string}", (value) => {
  myInfoPage.fillFieldByLabel("Other Id", value);
});

When("the user saves the personal details", () => {
  myInfoPage.save();
});

Then("a success message is displayed", () => {
  myInfoPage.verifySuccessMessage();
});

When("the user clears the First Name field", () => {
  myInfoPage.clearFirstName();
});