/// <reference types="cypress" />
import {Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import DeleteCardActions from "../../pages/deleteCard/deleteCardActions";
import DeleteCardAssertions from "../../pages/deleteCard/deleteCardAssertions";
Given("user login to Trello", () => {
  LoginPage.visit();
  LoginPage.login("ayshah@gmail.com", "test@123");
});
When("user archives the card", () => {
  DeleteCardActions.archiveCard();
});

When("user deletes the card permanently", () => {
  DeleteCardActions.deleteCard();
});

Then("the card should be deleted", () => {
  DeleteCardAssertions.verifyCardDeleted();
});
Then("take a screenshot of the full board", () => {
  cy.screenshot("boards/fullBoard", { capture: "fullPage" });
});