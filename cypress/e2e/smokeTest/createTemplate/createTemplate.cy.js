/// /<reference types="cypress" />
import {Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import TemplateActions from "../../pages/template/templateActions";
import TemplateAssertions from "../../pages/template/templateAssertions";

const templateName = "MyTemplate";
Given("user login to Trello", () => {
  LoginPage.visit();
  LoginPage.login("ayshah@gmail.com", "test@123");
});
When("user clicks create template", () => {
  TemplateActions.clickCreateTemplate();
});

When("user enters template name", () => {
  TemplateActions.enterTemplateName(templateName);
});

Then("template should be created", () => {
  TemplateAssertions.verifyTemplateCreated(templateName);
});