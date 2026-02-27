/// <reference types="cypress" />
import { Given, When } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/loginPage.js";
import TemplateActions from "../../pageObject/Templateobject/actions.cy.js";
import DeleteCardActions from "../../pageObject/deleteCard/actions.cy.js";

Given("user login to Trello", () => {
  LoginPage.visit();
  LoginPage.login("ayshah@gmail.com", "test@123");
});

When("user opens the board", () => {
  TemplateActions.openBoard("BOARD_NAME");
});

When("user selects existing template", () => {
  TemplateActions.selectTemplate();
});

When("user selects an existing card", () => {
  DeleteCardActions.selectCard();
});