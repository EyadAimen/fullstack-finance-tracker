import mysqlQuery from "../utils/query.mjs";
import { GoogleGenAI } from "@google/genai";
import formatForMySQL from "../utils/textFormatter.mjs";


const getAiRecommendation = async (request, response) => {
    const { id } = request.params;
    try {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth() + 1;
    
        const result = await mysqlQuery(`SELECT recommendation FROM AI WHERE userID = '${id}' AND MONTH(recommendationDate) = '${currentMonth}'`);
        const recommendation = result[0][0];
        
        if(!recommendation) return response.status(204).json({ message: "No recommendation for this month!" });
        return response.status(200).json(recommendation);
    } catch(error) {
        return response.status(500).json({ message: "Error in retireving the AI recommandation, try again later!" });
    }
}

const generateAiRecommendation = async (request, response) => {
    const { id, recommendationDate } = request.body;
    const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
    
    try {
        const result = await mysqlQuery(`SELECT * FROM Transaction WHERE userID = '${id}';`);
        if(result[0].length === 0) return response.status(400).json({ message: "Couldn't get the transaction data" });
        const userTransactions = JSON.stringify(result[0], null, 2);
        
        const aiResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `recommend the spending of these data ${userTransactions}`,
        config: {
            systemInstruction: `you are advising the user about their spending in the previous months and current month, you will analyze this data and then recommend something about the spending of the current month in compariston for previous months, this is the data: ${userTransactions}
            , make the response small and concise about the spendings and based on the spending if it is more than the previous months anaylze the spendings type and then say you have to reduce this, if it is better than previous months you can praise the user and tell the user what happened compared to previous months,
            and the maximum characters length is 65,535
            `
        }
      });

      const formattedAIRes = formatForMySQL(aiResponse.text);
      await mysqlQuery(`INSERT INTO AI (userID, recommendationDate, recommendation) VALUES
        ('${id}','${recommendationDate}', '${formattedAIRes}');
        `)

      response.status(201).json({ message: "AI responded successfully" })
    } catch(error) {
        response.status(500).json({ message: "Error in generating the AI response, please try again later!", error: error });
    }


}

export {
    getAiRecommendation,
    generateAiRecommendation
}