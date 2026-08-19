import bcrypt from "bcryptjs";
import mysqlQuery from "../utils/query.mjs";

const getUserData = async (request, response) => {
    const { id } =request.params;
    try {
        const result = await mysqlQuery(`SELECT id, username, email, goal, currency, refreshToken FROM User WHERE id = '${id}';`);
        const userData = result[0][0];
        return response.status(200).json(userData);
    } catch (error) {
        return response.status(404).json({ message: "User Not Found" });
    }
}

const createNewUser = async (request, response) => {
    const { username, email, password, goal, currency, refreshToken } = request.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await mysqlQuery(`INSERT INTO User ( username, email, password, goal, currency, refreshToken) VALUES
            ('${username}', '${email}', '${hashedPassword}', '${goal}', '${currency}', '${refreshToken}')`);
        response.status(201).json({ message: "Account created successfully!" });
    } catch (error) {
        return response.status(500).json({ message: "Something went wrong in creating the account, please try again" });
    }
}

const updateUserData = async (request, response) => {
    const { id, username, email, goal, currency } = request.body;
    try {
        await mysqlQuery(`UPDATE User 
                        SET username = '${username}', 
                        email = '${email}', 
                        goal = '${goal}',  
                        currency = '${currency}'
                        WHERE id = '${id}';`);
        response.status(200).json({ message: "Account updated successfully!" });
        
    } catch (error) {
        return response.status(500).json({ message: "Something went wrong in updating account information, please try again" });
    }
}


const deleteUser = async (request, response) => {
    const { id } = request.body;
    try {
        await mysqlQuery(`DELETE FROM User WHERE id = '${id}';`);
        return response.status(200).send({ message: "User deleted successfully" });
    } catch (error) {
        return response.sendStatus(500);
    }
}

export {
    getUserData,
    createNewUser,
    updateUserData,
    deleteUser
}