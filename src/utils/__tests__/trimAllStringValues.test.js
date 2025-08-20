import { trimAllStringValues } from "../trimAllStringValues.js";

// A posteriori, on s'est rendu compte d'une non-validation des test qui ne nous préciser, d'où venait l'erreur.
// On peut donc rajouter un test, et en en conclure également, que l'on doit tester d'abord les fonctions les plus basiques, avabnt de tester les fonctions avancées. Ici le minimum est quie l'objet retourné est la même structre que l'objet d'entrée

it('should return the same object structure', () => {
  // Arrange : on défini les données d'entrée à tester
  const input = {
    name: null,
    firstname: " Doe",
    email: "john.doe.mail.com",
    content: "  This is a test message"
  };

  // Act : on appelle la fonction à tester
  const result = trimAllStringValues(input);
  
  // Assert : on vérifie que le résultat est celui attendu
  expect(result).toStrictEqual({
    name: null,
    firstname: "Doe",
    email: "john.doe.mail.com",
    content: "This is a test message"
  });
});

// Alternativement avec Jest, et d'autre framework de test, on peut utiliser la fonction "it" qui est un alias de "test"
it("should remove the space from the beginning of the string", () => {
  // Arrange : on défini les données d'entrée à tester
  const input = {
    name: " John",
    firstname: " Doe",
    email: "john.doe.mail.com",
    content: "  This is a test message"
  };

  // Act : on appelle la fonction à tester
  const result = trimAllStringValues(input);

  // Assert : on vérifie que le résultat est celui attendu
  expect(result).toEqual({
    name: "John",
    firstname: "Doe",
    email: "john.doe.mail.com",
    content: "This is a test message"
  });
});

it("should remove the space from the end of the string", () => {
  // Arrange : on défini les données d'entrée à tester
  const input = {
    name: "John ",
    firstname: "Doe ",
    email: "john.doe.mail.com",
    content: "This is a test message     "
  };

  // Act : on appelle la fonction à tester
  const result = trimAllStringValues(input);

  // Assert : on vérifie que le résultat est celui attendu
  expect(result).toEqual({
    name: "John",
    firstname: "Doe",
    email: "john.doe.mail.com",
    content: "This is a test message"
  });
});

it("should remove the space from the beginning and the end of the string", () => {
  // Arrange : on défini les données d'entrée à tester
  const input = {
    name: "  John ",
    firstname: "  Doe ",
    email: "john.doe.mail.com",
    content: "  This is a test message     "
  };

  // Act : on appelle la fonction à tester
  const result = trimAllStringValues(input);

  // Assert : on vérifie que le résultat est celui attendu
  expect(result).toEqual({
    name: "John",
    firstname: "Doe",
    email: "john.doe.mail.com",
    content: "This is a test message"
  });
});


it("should ignore the numeric values", () => {
  // Arrange : on défini les données d'entrée à tester
  const input = {
    name: "  John ",
    age: 30,
  };

  // Act : on appelle la fonction à tester
  const result = trimAllStringValues(input);

  // Assert : on vérifie que le résultat est celui attendu
  expect(result).toEqual({
    name: "John",
    age: 30,
  });
});

it('should throw an error if the input is not an object', () => {
  // Arrange : on défini les données d'entrée à tester
  const input = "This is not an object";

  // Act & Assert : on vérifie que la fonction lance une erreur
  expect(() => trimAllStringValues(input)).toThrow("Please provide a valid object");
});