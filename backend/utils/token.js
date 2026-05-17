import  jwt from "jsonwebtoken"

const genToken = async(userId) => {
    try{
        const token = await jwt.sign({id: userId}, process.env.JWT_SECRET, {expiresIn: '7d'});
    return token;
    }catch(err){
        throw new Error(err.message);
    }
}
export default genToken;