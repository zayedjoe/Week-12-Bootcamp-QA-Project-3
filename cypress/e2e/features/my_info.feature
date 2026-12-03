Feature: My Info

  Background:
    Given the user is logged in as "Admin"
    And the user opens the My Info menu

  @positive
  Scenario: View personal details
    Then the Personal Details section is displayed
    And the First Name and Last Name fields are not empty

  @positive
  Scenario: Update Other Id successfully
    When the user changes the Other Id to "QA12345"
    And the user saves the personal details
    Then a success message is displayed

  @negative
  Scenario: Cannot save with empty First Name
    When the user clears the First Name field
    And the user saves the personal details
    Then the error message "Required" is displayed