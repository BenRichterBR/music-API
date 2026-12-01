//import dependencies
import jwt from 'jsonwebtoken';

//create JWT and send it back to the client
export async function jwtCreator(req, res) {
    
    try {

        const frontend = req.query;

        const payload = {
            frontend: frontend,
        }
        
        const token = jwt.sign(JSON.stringify(payload), 'look-for-good-music', { algorithm: 'HS256' });

        res.status(200).json({ success: true, token: token });
    } catch (error) {
        console.error('An error occurred. ', error);
        res.status(500).json({ message: 'A server error occurred.' });
    }
    
}