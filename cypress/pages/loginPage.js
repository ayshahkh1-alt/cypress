class LoginPage {

  visit() {
    cy.visit("https://trello.com/login");
    return this;
  }

  login() {
    
    cy.get('#user').type("ayshah@gmail.com");

    cy.get('#login').click();

    cy.get('#password').type("test@123", { log: false });

    cy.get('#login-submit').click();

    return this;
  }
}

export default new LoginPage();