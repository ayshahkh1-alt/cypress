Feature: Update Template Name

Scenario: User updates template name
  Given user login to Trello
  When user opens the board
  And user selects existing template
  And user edits template name
  Then template name should be updated