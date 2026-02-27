Feature: Move Template

Scenario: User moves template to another list
  Given user login to Trello
  When user opens the board
  And user selects existing template
  And user moves template to another list
  Then template should appear in new list