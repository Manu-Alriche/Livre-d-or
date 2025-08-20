import { handleForm} from "../messageController.js";
// Pour l'objet jest qui fourni les méthode mock (ente autres) n'est pas charger de façon global (il est trop gros)
import { jest } from "@jest/globals";

describe("handleForm", () => {

  process.env.NODE_ENV = "test"; 

  it("should add to the database", async () => {
    // Arrange
    // Afin de pouvoir exécuter un controller on a besoin de simuler req, et res
    // Cela s'appelle un mock
    // Pourquoi on simule ? Parce que l'on ne veut pas réellement exécuter les function sous-jacentes, elles ontdéjà été tester par les test unitaires.
    const req = {
      body: {
        name: " John",
        firstname: " Doe",
        // Afin de ne pas rentrer dans le cas ou l'email existe déjà on ajoute un timestamp à l'email
        // Attention : On ne teste pas les insertions en BDD sur une base de production, on devra créer une base de test pour cela
        email: `john.doe${new Date().getTime()}@mail.com`,
        content: "  This is a test message"
      },
      session: {}
    };
    const res = {
      // Jest fourni ce que l'on appelle des espions (spies) qui sont des fonctions qui permettent de vérifier si elles ont été appelées, combien de fois, avec quels arguments, etc.
      // status: function(){return this},
      // Un mock est une simulation de function qui peut être espionnable
      status: jest.fn().mockReturnThis(),
      //redirect: function(){}
      redirect: jest.fn()
    };

    // act
    await handleForm(req, res);

    // assert
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.redirect).toHaveBeenCalledWith("/");
  });

  it("should throw an error if message is not valid", async () => {

    // arrange
    const req = {
      body: {
        name: "",
        firstname: " Doe",
        email: `john.doe${new Date().getTime()}@mail.com`,
        content: "  This is a test message"
      },
      session: {}
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      redirect: jest.fn()
    };
    

    // assert
    await handleForm(req, res);

    expect(res.status).toHaveBeenCalledWith(422);
    expect(res.redirect).toHaveBeenCalledWith("/");
  });

});