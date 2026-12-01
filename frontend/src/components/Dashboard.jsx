//import modules
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from '../routes/NavBar';
import { useContext, useState, useEffect } from 'react';
import { FavsContext } from '../contexts/FavsContext';
import SearchedItems from './SearchedItems';
import { SearchContext } from '../contexts/SearchContext';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { EmptySearchContext } from '../contexts/EmptySearchContext';

/**
 * Display either empty dashboard message or the search results. useEffect hook reacts to changes in search result array.
 * favsAdder function allows adding titles to allFavs array.
 * Also display NavBar element at the top of the page. 
 */
export default function Dashboard() {

  const { allFavs, setAllFavs } = useContext(FavsContext);

  const { allSearch, setAllSearch } = useContext(SearchContext);

  const { isEmpty, setIsEmpty } = useContext(EmptySearchContext);

  const [displayResults, setDisplayResults] = useState([]);
  
  useEffect(() => {
    displayFN();
  }, [allSearch]);

  const displayFN = () => {
    setDisplayResults(allSearch);
  }

  const favsAdder = (e) => {
    e.preventDefault();
    const whatClicked = e.target.parentElement.parentElement.parentElement.parentElement.id.split('-', [2])[1].toString();

    const currentFavs = allFavs;
    console.log(currentFavs.includes(allSearch[whatClicked]));

    if (currentFavs.includes(allSearch[whatClicked]) === false) {
      currentFavs.push(allSearch[whatClicked]);
    } else return

    setAllFavs(currentFavs);
  }

  if (isEmpty === true) {
    return (
      <>
        <NavBar />

        <br />
        <br />
        <br />
        <br />
        
        <div className='snarky-comment-box'>
          <p className='snarky-comment'>Hm. Your tastes are a little bit to niche for this application...</p>
        </div>
      </>
    )
  } else if (allSearch.length === 0) {
    return (
      <>
        <NavBar />

        <br />
        <br />
        <br />
        <br />
        
        <div className='snarky-comment-box'>
          <p className='snarky-comment'>That search button is looking mighty enticing...</p>
        </div>
      </>
    )
  } else {
    return (
      <>
        <NavBar />

        <br />
        <br />
        <br />
        <br />

        <Container className='main-display'>
          { displayResults ?
            <Row>
              {displayResults.map((result) => {

                const keyIs = displayResults.indexOf(result);

                const IDis = 'result-' + keyIs;

                return (
                  <Col key={keyIs} id={IDis}>
                    <SearchedItems artworkUrl100={result.artworkUrl100} trackName={result.trackName} collectionName={result.collectionName} artistViewUrl={result.artistViewUrl} artistName={result.artistName} longDescription={result.longDescription} shortDescription={result.shortDescription} description={result.description} kind={result.kind} wrapperType={result.wrapperType} primaryGenreName={result.primaryGenreName} releaseDate={result.releaseDate} copyright={result.copyright} favsAdder={favsAdder} />
                  </Col>
                );
              })}
            </Row>
            : null 
          }
          
        </Container>
      </>
  )
  }
  
}
