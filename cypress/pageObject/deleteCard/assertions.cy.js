class DeleteCardAssertions {

verifyCardDeleted(){
    cy.contains("test").should('not.exist');
    return this;
}

}

export default new DeleteCardAssertions();