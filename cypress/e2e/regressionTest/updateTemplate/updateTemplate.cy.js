/// <reference types="cypress" />
import {Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import TemplateActions from "../../pages/template/templateActions";
import TemplateAssertions from "../../pages/template/templateAssertions";

const newName = "UpdatedTemplate";
Given("user login to Trello", () => {
  LoginPage.visit();
  LoginPage.login("ayshah@gmail.com", "test@123");
});
When("user edits template name", () => {
  TemplateActions.editTemplate(newName);
});

Then("template name should be updated", () => {
  TemplateAssertions.verifyTemplateUpdated(newName);
});
