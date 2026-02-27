Feature: Delete Existing Card

Scenario: User deletes an existing card
  Given user login to Trello
  When user opens the board
  And user selects an existing card
  And user archives the card
  And user deletes the card permanently
  Then the card should be deleted
  And take a screenshot of the full board