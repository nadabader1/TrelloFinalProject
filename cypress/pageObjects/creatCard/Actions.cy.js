class creatCardActions {
  openBoard(url) {
    cy.visit(url)
    return this
  }

  clickOnAddACardButton() {
    cy.findAllByTestId("list-add-card-button").first().click()
    return this
  }

  typeInCardTitleField(cardName) {
    cy.findByTestId("list-card-composer-textarea").type(cardName)
    return this
  }

  clickOnAddCardButton() {
    cy.findByTestId("list-card-composer-add-card-button").click()
    return this
  }
}

export default creatCardActions