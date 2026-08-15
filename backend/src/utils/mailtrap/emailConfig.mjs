import { MailtrapClient } from "mailtrap";
import dotenv from "dotenv";
dotenv.config()
const TOKEN = "6d7f5df9c31881a31e4dd2a455b7e842";

const mailTrapClient = new MailtrapClient({
  token: TOKEN,
});

const sender = {
  email: "hello@demomailtrap.co",
  name: "Verify your account",
};


export  {mailTrapClient, sender};

