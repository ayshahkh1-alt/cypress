class DeleteCardActions {

openBoard(boardName){
    cy.contains(boardName).click()
      return this;
}

selectCard(){
    cy.get('.list-card').first().click()
      return this;
}

archiveCard(){
    cy.contains("Archive").click()
      return this;
}

deleteCard(){
    cy.contains("Delete").click()
    return this;
}
delete(){
cy.request({
  method: "DELETE",
  url: `https://api.trello.com/1/cards`,
    key: Cypress.env("apiKey"),
    token: Cypress.env("apiToken")
    
  }
)
return this;
}


}

export default new DeleteCardActions();