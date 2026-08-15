import { mailTrapClient, sender } from "./emailConfig.mjs";
import { VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.mjs";

const sendVerificationEmail = async (email, verificationToken) => {
    const recipient = [{ email }];

    try {
        const response = await mailTrapClient.send({
            from: sender,
            to: ["eyad200210@gmail.com"],
            subject: "Verify Your Email!",
            html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
            category: "Email Verification",
        });
        console.log("email sent successfully")
    } catch(error) {
        throw new Error(error);
    }
}


export default sendVerificationEmail;