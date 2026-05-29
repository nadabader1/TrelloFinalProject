Feature: move template functionality

  Scenario: validate that the user can move template to another list successfully
    Given user opens board for move template test
    When user opens template card for move
    And user moves template card to another list
    Then template card should be moved successfully