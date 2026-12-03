Feature: Logout

  Background:
    Given the user is logged in as "Admin"

  @positive
  Scenario: Successful logout
    When the user clicks Logout from the profile menu
    Then the user is redirected to the login page

  @negative
  Scenario: Cannot access Dashboard after logout
    Given the user has logged out
    When the user navigates directly to the Dashboard URL
    Then the user is redirected to the login page