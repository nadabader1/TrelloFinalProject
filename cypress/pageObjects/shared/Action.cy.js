class sharedActions {
  loginToTrelloWebsite() {
    cy.loginToTrello()
    return this
  }
}

export default sharedActions