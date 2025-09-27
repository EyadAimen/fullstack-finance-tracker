import { MailtrapClient } from "mailtrap";
import dotenv from "dotenv";
dotenv.config()
const TOKEN = EMAIL_VERIFICATION_TOKEN;

const mailTrapClient = new MailtrapClient({
  token: TOKEN,
});

const sender = {
  email: "hello@demomailtrap.co",
  name: "Verify your account",
};


export  {mailTrapClient, sender};

