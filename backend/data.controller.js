//import relevant dependencies
import axios from "axios";

//extract query terms and fetch data from API, then return data to client
export async function findData(req, res) {
    const termParams = req.query.term;
    const mediaParams = req.query.media;

    const axiosURl = `https://itunes.apple.com/search?term=${termParams}&media=${mediaParams}`;
    
    if (termParams === undefined) {
        res.status(200).send({ message: 'Component mounted.'});
        return;
    } else {

        try {
            const response = await axios.get(axiosURl);

            res.status(200).json({ success: true, data: response.data });
        } catch (error) {
            res.status(500).send({ message: 'Some error occurred.'})
        }   
    }
}