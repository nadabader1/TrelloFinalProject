class createBoardAssertions {
  checkUrlIsContain(boardName) {
    cy.url().should("contain", boardName)
    return this
  }

  checkBoardNameIsContain(boardName) {
    cy.contains(boardName, { timeout: 30000 })
      .should("be.visible")

    return this
  }
}

export default createBoardAssertions