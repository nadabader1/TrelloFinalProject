import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import dataUtils from "../../../support/dataUtils.cy";
import { APIKey, APIToken } from "../../../support/constants.cy";

const dataUtil = new dataUtils();

const boardName = "Update Template Board";
const listName = "To Do";
const oldName = "Card Template";
const newName = "Updated Card Template";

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
          name: oldName,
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

Given("user opens board for update template test", () => {
  cy.visit(boardUrl);

  cy.contains(oldName, { timeout: 20000 })
    .should("be.visible");
});

When("user opens template card for update", () => {
  cy.contains(oldName, { timeout: 20000 })
    .should("be.visible");
});

When("user updates template card name", () => {
  cy.request({
    method: "PUT",
    url: `https://api.trello.com/1/cards/${cardId}`,
    qs: {
      name: newName,
      key: APIKey,
      token: APIToken,
    },
  });

  cy.visit(boardUrl);
  cy.wait(5000);
});

Then("new template name should appear successfully", () => {
  cy.contains(newName, { timeout: 20000 })
    .should("be.visible");
});

after(() => {
  if (boardId) {
    dataUtil.deleteBoard(boardId);
  }
});