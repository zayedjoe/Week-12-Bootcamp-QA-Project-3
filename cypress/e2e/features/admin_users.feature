Feature: Admin - System Users

  Background:
    Given the user is logged in as "Admin"
    And the user opens Admin > User Management > Users

  @positive
  Scenario: Search user by existing username
    When the user searches for username "Admin"
    Then the result list contains a user with username "Admin"

  @negative
  Scenario: Search user by non-existing username
    When the user searches for username "zzzz_not_exist"
    Then the message "No Records Found" is displayed

  @positive
  Scenario: Reset search filter
    Given the user has searched for username "Admin"
    When the user clicks the Reset button
    Then the Username filter is cleared