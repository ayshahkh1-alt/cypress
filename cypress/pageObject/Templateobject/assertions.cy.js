class TemplateAssertions {

verifyTemplateCreated(name){
    cy.contains(name).should('be.visible')
    return this;
}
verifyTemplateUpdated(newName){
    cy.contains(newName).should('be.visible')
    return this;
}
verifyTemplateMoved(name){
    cy.contains(name).should('be.visible')
    return this;
}
verifyTemplateHidden(name){
    cy.contains(name).should('not.exist')
    return this;
}
}

export default new TemplateAssertions();