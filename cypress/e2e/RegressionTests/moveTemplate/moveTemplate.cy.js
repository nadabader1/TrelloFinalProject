import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import dataUtils from "../../../support/dataUtils.cy";
import { APIKey, APIToken } from "../../../support/constants.cy";

const dataUtil = new dataUtils();

const boardName = "Move Template Board";
const firstListName = "To Do";
const secondListName = "Done";
const templateName = "Card Template";

let boardUrl;
let boardId;
let firstListId;
let secondListId;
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
        name: firstListName,
        idBoard: boardId,
        key: APIKey,
        token: APIToken,
      },
    }).then((firstListResponse) => {
      firstListId = firstListResponse.body.id;

      cy.request({
        method: "POST",
        url: "https://api.trello.com/1/cards",
        qs: {
          name: templateName,
          idList: firstListId,
          key: APIKey,
          token: APIToken,
        },
      }).then((cardResponse) => {
        cardId = cardResponse.body.id;
      });
    });

    cy.request({
      method: "POST",
      url: "https://api.trello.com/1/lists",
      qs: {
        name: secondListName,
        idBoard: boardId,
        key: APIKey,
        token: APIToken,
      },
    }).then((secondListResponse) => {
      secondListId = secondListResponse.body.id;
    });
  });
});

Given("user opens board for move template test", () => {
  cy.visit(boardUrl);

  cy.contains(templateName, { timeout: 20000 })
    .should("be.visible");
});

When("user opens template card for move", () => {
  cy.contains(templateName, { timeout: 20000 })
    .should("be.visible");
});

When("user moves template card to another list", () => {
  cy.request({
    method: "PUT",
    url: `https://api.trello.com/1/cards/${cardId}`,
    qs: {
      idList: secondListId,
      key: APIKey,
      token: APIToken,
    },
  });

  cy.visit(boardUrl);
  cy.wait(5000);
});

Then("template card should be moved successfully", () => {
  cy.contains('[data-testid="list-name"]', secondListName, { timeout: 20000 })
    .parents('[data-testid="list"]')
    .within(() => {
      cy.contains(templateName, { timeout: 20000 })
        .should("be.visible");
    });
});

after(() => {
  if (boardId) {
    dataUtil.deleteBoard(boardId);
  }
});