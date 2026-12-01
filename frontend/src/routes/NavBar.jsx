//import modules
import { Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Dropdown from 'react-bootstrap/Dropdown';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Button from 'react-bootstrap/Button';
import { useContext, useState, useEffect } from 'react';
import { SearchContext } from '../contexts/SearchContext';
import axios from 'axios';
import { EmptySearchContext } from '../contexts/EmptySearchContext';

/**
 * first useEffect hook gets a JWT to authorise future API calls and stores it in sessionStorage.
 * second useEffect hook uses the JWT in its header for an API call and uses determined search terms and, if selected, media requests. 
 * The response is stored in state to be rendered by the Dashboard component. A change to the search term or media request triggers a re-render of this useEffect hook.
 * searchSetter determines what term the user searches for and what media, if applicable.
 * pickDash and pickFavs add a green border to the active tab in the NavBar and navigate to the chosen tab.
 * The component displays a navigation bar with the tabs 'Dashboard' and 'Favourites' as well as a search bar with a split dropdown button which allows users to choose different media types to search for.
 * If the search returns no results, the EmptySearchContext is set to true so the Dashboard component renders the corresponding error message.
 */
export default function NavBar() {

    const searchIcon = String.fromCodePoint(128269);

    const { allSearch, setAllSearch } = useContext(SearchContext);

    const [searchTerm, setSearchTerm] = useState('');

    const [mediaTerm, setMediaTerm] = useState('');

    const { isEmpty, setIsEmpty } = useContext(EmptySearchContext);

    const nav = useNavigate();

    const JWT = sessionStorage.getItem('authToken');

    useEffect(() => {
        axios.get('http://localhost:8000/?query=frontend-says-hello')
        .then((response) => {
            sessionStorage.setItem('authToken', response.data.token)}
        )
        .catch((err) => console.log('An error occurred.', err))
    }, []);

    useEffect(() => {

        axios.get(`http://localhost:8000/api/search/?${searchTerm}&media=${mediaTerm}`, {
            headers: {
                Authorization: 'Bearer ' + JWT
            }
        })
        .then(response => {
            const searchArray = response.data.data.results;
            if (searchArray.length === 0) {
                setIsEmpty(true);
            } else {
                setAllSearch(searchArray);
                setIsEmpty(false);
            }
        })
        .catch((err) => console.log('An error occurred.', err));

    }, [searchTerm, mediaTerm]);

    const searchSetter = (e) => {
        e.preventDefault();

        const searchInput = 'term=' + document.getElementById('search').value.toLowerCase().replaceAll(/ /g, '+');
        const mediaInput = e.target.innerHTML;

        document.getElementById('search').value = '';
        
        setSearchTerm(searchInput);        

        if (mediaInput === 'Search' || mediaInput === 'All (default)') {
            setMediaTerm('all');
        } else if (mediaInput === 'Audiobook') {
            setMediaTerm('audiobook');
        } else if (mediaInput === 'Ebook') {
            setMediaTerm('ebook');
        } else if (mediaInput === 'Movie') {
            setMediaTerm('movie');
        } else if (mediaInput === 'Music') {
            setMediaTerm('music');
        } else if (mediaInput === 'Short Film') {
            setMediaTerm('short-film');
        } else if (mediaInput === 'Software') {
            setMediaTerm('software');
        } else if (mediaInput === 'TV Show') {
            setMediaTerm('tv-show');
        }

        nav('/');
    }

    const pickDash = () => {
        nav('/');
        document.getElementById('dash').style.border = '2px solid #198754';
        document.getElementById('favs').style.border = 'transparent';
    }

    const pickFavs = () => {
        nav('/favs');
        document.getElementById('favs').style.border = '2px solid #198754';
        document.getElementById('dash').style.border = 'transparent';
    }

    return (
        <Navbar expand='lg' className='bg-body-tertiary' fixed='top' data-bs-theme='dark'>
            <Container>
               
                <Nav justify variant='pills' className='nav-links-group'>
                    <Link className='nav-link' id='dash' onClick={pickDash}>
                        <h4>Dashboard</h4>
                    </Link>
                    <Link className='nav-link' id='favs' onClick={pickFavs}>
                        <h4>Favourites</h4>
                    </Link>
                </Nav>
                
                <span style={{ fontSize: '44px' }}>&nbsp;</span>
                
                <Form>
                    <Row>
                        <Col xs='auto'>
                            <Form.Control id='search' type='text' placeholder={searchIcon} className='mr-sm-2' /> 
                        </Col>
                        <Col xs='auto'>
                            <Dropdown  as={ButtonGroup}>
                                <Button variant='success' onClick={searchSetter} type='submit'>Search</Button>

                                <Dropdown.Toggle variant='success' id='dropdown-search' split />

                                <Dropdown.Menu>
                                    <Dropdown.Item onClick={searchSetter}>
                                        All (default)
                                    </Dropdown.Item>
                                    <Dropdown.Divider />
                                    <Dropdown.Item onClick={searchSetter}>
                                        Audiobook
                                    </Dropdown.Item>
                                    <Dropdown.Item onClick={searchSetter}>
                                        Ebook
                                    </Dropdown.Item>
                                    <Dropdown.Item onClick={searchSetter}>
                                        Movie
                                    </Dropdown.Item>
                                    <Dropdown.Item onClick={searchSetter}>
                                        Music
                                    </Dropdown.Item>
                                    <Dropdown.Item onClick={searchSetter}>
                                        Short Film
                                    </Dropdown.Item>
                                    <Dropdown.Item onClick={searchSetter}>
                                        Software
                                    </Dropdown.Item>
                                    <Dropdown.Item onClick={searchSetter}>
                                        TV Show
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Col>
                    </Row>
                </Form>
            </Container>
        </Navbar>
    );
}