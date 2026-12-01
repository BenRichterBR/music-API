//import modules
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';

//display each item in the same way. change 'kind', 'wrapperType', 'releaseDate', and all descriptions to more human-friendly display.
//ternary operators control that each field is filled even if the relevant property is missing
//includes button to add item to favourites list, which changes its name and adds a heart emoji to the item name upon being clicked
function SearchedItems({ artworkUrl100, trackName, collectionName, artistViewUrl, artistName, longDescription, shortDescription, description, kind, wrapperType, primaryGenreName, releaseDate, favsAdder }) {

    const changeKindFN = (kind) => {
        if (kind === 'feature-movie') {
            return 'Feature Movie';
        } else if (kind === 'tv-episode') {
         return 'TV Episode';
        } else if (kind === 'podcast') {
            return 'Podcast';
        } else if (kind === 'song') {
            return 'Song';
        } else if (kind === 'album') {
            return 'Album';
        } else if (kind === 'coached-audio') {
            return 'Coached Audio';
        } else if (kind === 'interactive-booklet') {
            return 'Interactive Booklet';
        } else if (kind === 'music-video') {
            return 'Music Video';
        } else if (kind === 'pdf') {
            return 'PDF';
        } else if (kind === 'podcast-episode') {
            return 'Podcast Episode';
        } else if (kind === 'software-package') {
            return 'Software Package';
        } else if (kind === 'artist') {
            return 'Artist';
        } else if (kind === 'ebook') {
            return 'Ebook';
        } else {
            return kind;
        }
    }

    const changeWrapperTypeFN = (wrapperType) => {
        if (wrapperType === 'audiobook') {
            return 'Audiobook';
        } else {
            return wrapperType;
        }
    }

    const changeRDFN = (releaseDate) => {
        const rDate = releaseDate.split('T', [1]);
        return rDate;
    }

    const changeDescriptionFN = (description) => {
        if (description) {
            const noHTML = description.replaceAll('<br \/>',' ').replaceAll('<b>', ' ').replaceAll('<\/b>',' ').replaceAll('<i>', '').replaceAll('<\/i>',' ').replaceAll('&#xa0;',' ');
            return noHTML;
        }
    }

    const uLikeMe = (e) => {
        favsAdder(e);
        e.target.innerHTML = 'Aw, you liked me!';
        document.getElementById(heartID).innerHTML = loveHeart;
    }

    const loveHeart = '&#128149;'

    const heartID = 'love-heart-' + artworkUrl100;

    const changeMediaType = changeKindFN(kind);

    const changeWrapperType = changeWrapperTypeFN(wrapperType);

    const changedReleaseDate = changeRDFN(releaseDate);

    const changedDescription = changeDescriptionFN(description);

    return (
        <>
        <Card style={{ width: '18rem', height: '40rem' }} className='result-card'>
            <Card.Img variant="top" style={{ width: '100px', height: '100px' }} className='img-class' src={artworkUrl100} />
            
            <Card.Body className='description'>
                <Card.Title>
                    { trackName ? 
                        <b><span id={heartID}></span>{trackName}</b>
                        : <b><span id={heartID}></span>{collectionName}</b>
                    }
                    
                    <br />
                    
                    { artistName ?
                        <span>by <b><a href={artistViewUrl}>{artistName}</a></b></span>
                        : null
                    }
                    
                </Card.Title>
                
                { longDescription ?
                    <Card.Text>{longDescription}</Card.Text>
                    : shortDescription ?
                    <Card.Text>{shortDescription}</Card.Text>
                    : description ?
                    <Card.Text className='description-box'>{changedDescription}</Card.Text>
                    : <Card.Text>No description available...</Card.Text>
                }
            
            </Card.Body>
            
            <ListGroup className='btn-list-item'>
                
                
                { kind ?
                    <ListGroup.Item>{changeMediaType}</ListGroup.Item>
                    : wrapperType ? 
                    <ListGroup.Item>{changeWrapperType}</ListGroup.Item>
                    : <ListGroup.Item>No media type available...</ListGroup.Item>
                }
                
                { primaryGenreName ?
                    <ListGroup.Item>{primaryGenreName}</ListGroup.Item>
                    : <ListGroup.Item>No genre available...</ListGroup.Item>
                }
                
                { releaseDate ?
                    <ListGroup.Item>Released {changedReleaseDate}</ListGroup.Item>
                    : <ListGroup.Item>No release date available...</ListGroup.Item>
                }

                <ListGroup.Item>
                    <Button variant='success' onClick={uLikeMe} className='favs-btn'>
                        Add to Favourites
                    </Button>
                </ListGroup.Item>
            
            </ListGroup>
        
        </Card>
        <br />
    </>
  );
}

export default SearchedItems;