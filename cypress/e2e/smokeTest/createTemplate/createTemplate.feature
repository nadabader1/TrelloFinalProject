Feature: create template card functionality

  Scenario: validate that the user can create new template card successfully
    Given user opens board for create template test
    When user creates card template
    And user opens created template card
    And user makes card as template
    Then template card should appear successfully