Feature: Login
  As a registered user
  I want to log in to OrangeHRM
  So that I can access the HR system

  Background:
    Given the user is on the login page

  @positive
  Scenario: Successful login with valid credentials
    When the user logs in with username "Admin" and password "admin123"
    Then the user is redirected to the Dashboard page

  @negative
  Scenario Outline: Failed login with invalid credentials
    When the user logs in with username "<username>" and password "<password>"
    Then the error message "<message>" is displayed

    Examples:
      | username | password  | message             |
      | Admin    | wrong123  | Invalid credentials |
      | unknown  | admin123  | Invalid credentials |
      | Admin    | ADMIN123  | Invalid credentials |
      | Admin    |           | Required            |
      |          | admin123  | Required            |
      |          |           | Required            |

  @edge
  Scenario: Username is case-insensitive
    When the user logs in with username "admin" and password "admin123"
    Then the user is redirected to the Dashboard page