class TemplateActions {

clickCreateTemplate(){
    cy.contains("Create template").click()
    return this;
}

enterTemplateName(name){
    cy.get('textarea').type(name)
    cy.contains("Save").click()
    return this;
}
editTemplate(newName){
    cy.contains("Edit").click()
    cy.get('textarea').clear().type(newName)
    cy.contains("Save").click()
    return this;
}
moveTemplate(listName){
    cy.contains("Move").click()
    cy.get('select').select(listName)
    cy.contains("Move").click()
    return this;
}
hideTemplate(){
    cy.contains("Hide from list").click()
    return this;  
}
}

export default new TemplateActions();