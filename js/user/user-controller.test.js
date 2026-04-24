const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {
  let user = new User(1234, "Santiago", "santiago@generation.org");
  userController.add(user);
  expect(userController.getUsers()).toContain(user);
});

test('remove user to userController', () => {
  let user = new User(1234, "Santiago", "santiago@generation.org");
  userController.add(user);
  userController.remove(user);
  expect(userController.users).not.toContain(user);
});

test('find user by email', () => {
  const controller = new UserController();
  let user = new User(1, "Juan", "juan@test.com");

  controller.add(user);

  expect(controller.findByEmail("juan@test.com")).toBe(user);
});

test('return undefined if email not found', () => {
  const controller = new UserController();

  expect(controller.findByEmail("no@test.com")).toBeUndefined();
});

test('find user by id', () => {
  const controller = new UserController();
  let user = new User(1, "Juan", "juan@test.com");

  controller.add(user);

  expect(controller.findById(1)).toBe(user);
});

test('return undefined if id not found', () => {
  const controller = new UserController();

  expect(controller.findById(99)).toBeUndefined();
});