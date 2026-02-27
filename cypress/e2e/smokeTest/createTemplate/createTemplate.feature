Feature: Create Card Template

Scenario: User creates new card template
  Given user login to Trello
  When user opens the board
  And user clicks create template
  And user enters template name
  Then template should be created