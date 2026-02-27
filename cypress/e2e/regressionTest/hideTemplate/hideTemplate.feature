Feature: Hide Template

Scenario: User hides template from list
  Given user login to Trello
  When user opens the board
  And user selects existing template
  And user hides template
  Then template should not be visible