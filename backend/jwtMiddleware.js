//import dependencies
import jwt from 'jsonwebtoken';

//extract JWT and verify it
export async function jwtMiddleware(req, res, next) {
    const jwtToken = req.headers['authorization'];

    const tokenExtract = jwtToken.split(' ')[1];

    try {
        const payload = jwt.verify(tokenExtract, 'look-for-good-music');

        req.payload = payload;

        next();
    } catch (error) {
        console.log(error);
        res.status(403).json({ message: 'Invalid token.' });
    }
}