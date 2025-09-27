import sendVerificationEmail from "../utils/mailtrap/emails.mjs";
import mysqlQuery from "../utils/query.mjs";

const verifyUser = async (request, response) => {
    const { id } = request.body;
    try {
        await mysqlQuery(`UPDATE user SET isVerified = TRUE WHERE id = '${id}';`);
        
        return response.status(200).json({ message: "Verified successfully!" });
    } catch(error) {
        return response.code(500).json({ message: "Error in verifying code!" });
    }
}

const resendCode = async (request, response) => {
    const { id, email } = request.body;
    const verificationToken = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    try {
        await mysqlQuery(`UPDATE user SET verificationToken = '${verificationToken}' WHERE id = '${id}';`);
        await sendVerificationEmail("eyad200210@gmail.com", verificationToken);
        return response.status(200).json({message: "Code sent successfully"})
    } catch(error) {    
        return response.status(500).json({message: "Error in sending code"});
    }
    
}

export {
    verifyUser,
    resendCode
}