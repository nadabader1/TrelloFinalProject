Feature: delete card functionality

  Scenario: validate that the user can delete existing card successfully
    Given user opens board for delete card test
    When user takes screenshot for full board page
    And user opens card for delete
    And user archives and deletes the card
    Then deleted card should not appear on board