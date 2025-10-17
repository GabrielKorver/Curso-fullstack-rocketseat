class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  sendEmail() {
    console.log(`E-mail enviado para ${this.email}`);
  }
}

const user = new User("João", "joao@example.com");
user.sendEmail();
