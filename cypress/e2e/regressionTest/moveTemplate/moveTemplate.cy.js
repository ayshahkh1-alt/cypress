/// <reference types="cypress" />
import {Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import TemplateActions from "../../pages/template/templateActions";
import TemplateAssertions from "../../pages/template/templateAssertions";

const listName = "Done";
Given("user login to Trello", () => {
  LoginPage.visit();
  LoginPage.login("ayshah@gmail.com", "test@123");
});
When("user moves template to another list", () => {
  TemplateActions.moveTemplate(listName);
});

Then("template should appear in new list", () => {
  TemplateAssertions.verifyTemplateMoved(listName);
});