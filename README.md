# Capstone Project - Full Stack App with React and Express
This project showcases my prowess with ReactJS, ExpressJS, API calls, and JWT-based authorisation.

## Installation Guide
1. clone this repository to your local device
2. inside capstone-project/backend/ run `npm install` then `npm start`
3. inside capstone-project/frontend/ run `npm install` then `npm run dev`
4. open http://localhost:5173 in your browser

## Usage Guide
- no login necessary; the authorisation JWT is stored in sessionStorage
- enter a search term in the search bar in the top left corner, then click 'Search' / use the Enter key / open the dropdown to select a media type
- the application will now query the iTunes API for the searched term and, if selected, the relevant media query
- if results have been found, the dashboard will be populated with them
- if no results have been found (e.g. invalid search term / too many API calls (> 20/min)) an error message will be displayed
- results can be added to the favourites list, which can be found under the favourites tab
- inside the favourites tab media can be removed from the favourites list
- calling a search from inside the favourites tab returns the user to the dashboard
- where available, the search results will include artwork (100x100px) and links to the artist's iTunes page
- if the API does not deliver a piece of information (e.g. no description available) an error message will display in the appropriate place for the affected result

- the application does not collect information about the user
- the favourites list is not stored, meaning a page reload returns an empty favourites list
- search terms and search results are not stored by the application

## Credits
Built in the course of my [HyperionDev Full-Stack Web Development Bootcamp](https://www.hyperiondev.com/partner/icl/web-development/).
Assisted by my cat sitting on the keyboard. Thank you, Mr Cheese!

## License
MIT License

Copyright (c) 2026 Ben Richter

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
