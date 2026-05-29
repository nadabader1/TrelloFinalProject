import { APIKey, APIToken } from "../support/constants.cy"

class dataUtils {

  createBoard(boardName) {
    return cy.request(
      "POST",
      `https://api.trello.com/1/boards/?name=${boardName}&key=${APIKey}&token=${APIToken}`
    )
  }
 deleteBoard(boardId) {
  return cy.request({
    method: "DELETE",
    url: `https://api.trello.com/1/boards/${boardId}`,
    qs: {
      key: APIKey,
      token: APIToken
    },
    failOnStatusCode: false
  })
}

}

export default dataUtils