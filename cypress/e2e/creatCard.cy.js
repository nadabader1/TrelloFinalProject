import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import dataUtils from "../support/dataUtils.cy";
import creatCardActions from "../pageObjects/creatCard/Actions.cy";

const dataUtil = new dataUtils();
const cardActions = new creatCardActions();

let boardUrl;
let boardId;

before(() => {
  cy.loginToTrello();

  dataUtil.createBoard("cyBoard").then((response) => {
    boardUrl = response.body.url;
    boardId = response.body.id;
  });
});

Given("The user navigates to the board", () => {
  cardActions.openBoard(boardUrl);
  cy.wait(3000);
});

When("The user clicks on add a card button", () => {

});

When("The user types the card title in the card title field", () => {

});

When("The user clicks on add card button", () => {

});

Then("The card should be created successfully", () => {

});

after(() => {
  dataUtil.deleteBoard(boardId);
});