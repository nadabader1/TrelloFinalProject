Feature: update template name functionality

  Scenario: validate that the user can update template name successfully
    Given user opens board for update template test
    When user opens template card for update
    And user updates template card name
    Then new template name should appear successfully