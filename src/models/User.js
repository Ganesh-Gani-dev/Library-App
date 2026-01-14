export class User {
  constructor(name, email) {
    this.id = crypto.getRandomValues;

    this.name = name;
    this.email = email;
  }

  getRole() {
    return "User";
  }
}
