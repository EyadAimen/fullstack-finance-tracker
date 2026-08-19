import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import generateAccessToken from "../utils/accessToken.mjs";
import mysqlQuery from "../utils/query.mjs";
import sendVerificationEmail from "../utils/mailtrap/emails.mjs";

// this code will check the user refreshtoken from the cookies
// and checks if there is a token or not, if there is a refreshToken this middleware will return the user
// from the database based on the token returned from the cookie and then creates the access token for the user;
const autologin = (request, response) => {
    const refreshToken = request.cookies.refreshToken
    if(!refreshToken) return response.status(204).json({ message: "Refresh token not found" });

    jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, async (err, payload) => {
        if(err) return response.sendStatus(403);

        const result = await mysqlQuery(`SELECT id, username, email, goal, currency, refreshToken, isVerified, verificationToken FROM User WHERE refreshToken = '${refreshToken}';`);
        const user = result[0][0];

        const accessToken = generateAccessToken({id: payload.id, type: "access"});
        return response.status(200).json({ accessToken: accessToken, user: user });
    })
}


// this middleware for creaing a user and assigning the refreshToken to the user with the user id as a payload
// then it will generate the access token for the user and return it as well with the user information
const signup = async (request, response) => {
    const { username, email, password, goal, currency } = request.body;
    
    try {
        const verificationToken = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
        const hashedPassword = await bcrypt.hash(password, 10);

        await mysqlQuery(`INSERT INTO User ( username, email, password, goal, currency, verificationToken) VALUES
            ('${username}', '${email}', '${hashedPassword}', '${goal}', '${currency}', '${verificationToken}');`);
            
            const result = await mysqlQuery(`SELECT id FROM User WHERE email = '${email}'`);
            const user = result[0][0];
            
            const payload = {
                id: user.id,
                type: "refresh"
            }
            
            const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "90d" });
            response.cookie("refreshToken", refreshToken, { maxAge: 60 * 60 * 24 * 1000 * 30, sameSite: "none", path: '/',  secure: true});
            
            await mysqlQuery(`UPDATE User SET refreshToken = '${refreshToken}' WHERE id = '${user.id}';`);
            const accessToken = generateAccessToken({ id: user.id, type: "access" });

            await sendVerificationEmail(email, verificationToken);
            return response.status(201).json({ message: "Account created successfully!", accessToken: accessToken ,user: {
                username: username,
                email: email,
                goal: goal,
                currency: currency,
                verificationToken: verificationToken,
                isVerified: false
            } });
        
    } catch (error) {
        console.log(error)
        return response.status(500).json({ message: "Something went wrong in creating the account, please try again", error: error });
    }
}


// this middleware is for logging the existing user to the website and generate the refreshToken for the user
const login = async (request, response) => {
    const { email, password } = request.body;
    try {
        const result = await mysqlQuery(`SELECT id, username, email, password, goal, currency, isVerified, verificationToken FROM User WHERE email = '${email}'`);
        const user = result[0][0];

        if(!user) return response.status(403).json({ message: "Invalid credentials" });

        const passwordMatches = await bcrypt.compare(password, user.password);
        if(!passwordMatches) return response.status(403).json({ message: "Invalid credentials" });

        // don't leak the password hash back to the client
        delete user.password;

        const refreshToken = jwt.sign({id: user.id, type: "refresh"}, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "90d" });
        await mysqlQuery(`UPDATE User SET refreshToken = '${refreshToken}' WHERE id = '${user.id}';`);
        response.cookie("refreshToken", refreshToken, { maxAge: 60 * 60 * 24 * 1000 * 30, sameSite: "none", path: '/', secure: true });
        const accessToken = generateAccessToken({ id: user.id, type: "access" });
        
        return response.status(200).json({
            message: "Sign in was successful",
            accessToken: accessToken,
            user: user
    });

    } catch (error) {
        return response.status(500).json({ message: "Could not sign you in to the website, please try again later!" });
    }
    
}       


const logout = async(request, response) => {
    response.clearCookie('refreshToken');
    return response.status(200).send({ message: "Log out successfully!" });
}


const deleteAccount = async (request, response) => {
    const { id } = request.params;    
    try {

        response.clearCookie('refreshToken');
        await mysqlQuery(`DELETE FROM User WHERE id = '${id}'`);
        return response.status(200).send({ message: "Account deleted successfully!" });
    } catch(error) {
        return response.status(500).json({message: "Error in deleting the account"});
    }
}

export {
    login,
    signup,
    autologin,
    logout,
    deleteAccount
}