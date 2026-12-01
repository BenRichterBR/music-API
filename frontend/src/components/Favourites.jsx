//import modules
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from "../routes/NavBar";
import { useContext, useState } from 'react';
import { FavsContext } from '../contexts/FavsContext';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import FavItems from './FavItems';

/**
 * Display either empty favourites list message or rendered list of favourites as well as a NavBar for either scenario.
 * favRM is attached to the remove from favourites button and removes the title from the list of favourites and triggers a re-render
 */
export default function Favourites() {

    const { allFavs, setAllFavs } = useContext(FavsContext);

    const favRM = (e) => {
        e.preventDefault();
        const whatClicked = e.target.parentElement.parentElement.parentElement.parentElement.id.split('-', [2])[1].toString();
        setAllFavs(allFavs.filter(result => result !== allFavs[whatClicked]));
    }

    if (allFavs.length === 0) {
        return (
            <>
                <NavBar />

                <br />
                <br />
                <br />
                <br />

                <div class='snarky-comment-box'>
                    <p class='snarky-comment'>Clearly your tastes are too niche...</p>
                </div>
            </>
        )
    } else {
        return(
            <>
            <NavBar />

            <br />
            <br />
            <br />
            <br />

            <Container className='main-display'>
                <Row>
                    {allFavs.map((result) => {

                    const keyIs = allFavs.indexOf(result);

                    const IDis = 'result-' + keyIs;

                    return (
                        <Col key={keyIs} id={IDis} className='favs-class'>
                        <FavItems artworkUrl100={result.artworkUrl100} trackName={result.trackName} collectionName={result.collectionName} artistViewUrl={result.artistViewUrl} artistName={result.artistName} longDescription={result.longDescription} shortDescription={result.shortDescription} description={result.description} kind={result.kind} wrapperType={result.wrapperType} primaryGenreName={result.primaryGenreName} releaseDate={result.releaseDate} copyright={result.copyright} favRM={favRM} />
                        </Col>
                    );
                    })}
                </Row>
                
            </Container>
            </>
        );
    }
}