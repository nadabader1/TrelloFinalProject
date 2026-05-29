import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import dataUtils from "../../../support/dataUtils.cy";
import { APIKey, APIToken } from "../../../support/constants.cy";

const dataUtil = new dataUtils();

const boardName = "Delete Card Board";
const listName = "To Do";
const cardName = "Card To Delete";

let boardUrl;
let boardId;
let listId;
let cardId;

before(() => {
  cy.loginToTrello();

  dataUtil.createBoard(boardName).then((boardResponse) => {
    boardUrl = boardResponse.body.url;
    boardId = boardResponse.body.id;

    cy.request({
      method: "POST",
      url: "https://api.trello.com/1/lists",
      qs: {
        name: listName,
        idBoard: boardId,
        key: APIKey,
        token: APIToken,
      },
    }).then((listResponse) => {
      listId = listResponse.body.id;

      cy.request({
        method: "POST",
        url: "https://api.trello.com/1/cards",
        qs: {
          name: cardName,
          idList: listId,
          key: APIKey,
          token: APIToken,
        },
      }).then((cardResponse) => {
        cardId = cardResponse.body.id;
      });
    });
  });
});

Given("user opens board for delete card test", () => {
  cy.visit(boardUrl);

  cy.contains(cardName, { timeout: 20000 })
    .should("be.visible");
});

When("user takes screenshot for full board page", () => {
  cy.screenshot("board-full-page", { capture: "fullPage" });
});

When("user opens card for delete", () => {
  cy.contains(cardName, { timeout: 20000 })
    .should("be.visible")
    .click({ force: true });

  cy.contains(cardName, { timeout: 20000 })
    .should("be.visible");
});

When("user archives and deletes the card", () => {
  cy.request({
    method: "DELETE",
    url: `https://api.trello.com/1/cards/${cardId}`,
    qs: {
      key: APIKey,
      token: APIToken,
    },
  });

  cy.visit(boardUrl);
  cy.wait(4000);
});

Then("deleted card should not appear on board", () => {
  cy.contains(cardName).should("not.exist");
});

after(() => {
  if (boardId) {
    dataUtil.deleteBoard(boardId);
  }
});