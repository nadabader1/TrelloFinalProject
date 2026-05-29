Feature: hide template functionality

  Scenario: validate that the user can hide template from list successfully
    Given user opens board for hide template test
    When user opens template card for hide
    And user hides template card from list
    Then template card should be hidden successfully