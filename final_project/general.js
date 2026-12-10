// Axios client helpers for the IBM Express Book Review project.
// Start the Express server (npm start) before calling these functions.

const axios = require('axios');

const BASE_URL = process.env.BOOKS_API_URL || 'http://localhost:5000';

// Retrieve the complete book catalogue using a Promise callback.
function getAllBooks(callback) {
  return axios
    .get(BASE_URL)
    .then((response) => {
      if (typeof callback === 'function') callback(null, response.data);
      return response.data;
    })
    .catch((error) => {
      if (typeof callback === 'function') {
        callback(error, null);
        return undefined;
      }
      throw error;
    });
}

// Retrieve one book by ISBN.
async function getBookByISBN(isbn) {
  const response = await axios.get(`${BASE_URL}/isbn/${encodeURIComponent(isbn)}`);
  return response.data;
}

// Retrieve books matching an author name.
async function getBooksByAuthor(author) {
  const response = await axios.get(
    `${BASE_URL}/author/${encodeURIComponent(author)}`
  );
  return response.data;
}

// Retrieve books matching a title.
async function getBooksByTitle(title) {
  const response = await axios.get(
    `${BASE_URL}/title/${encodeURIComponent(title)}`
  );
  return response.data;
}

// Retrieve reviews for a specific book.
async function getBookReview(isbn) {
  const response = await axios.get(
    `${BASE_URL}/review/${encodeURIComponent(isbn)}`
  );
  return response.data;
}

module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  getBookReview
};

// Optional command-line smoke test:
// node general.js all
// node general.js isbn 1
// node general.js author "Jane Austen"
// node general.js title "Pride and Prejudice"
// node general.js review 1
if (require.main === module) {
  const [command, ...args] = process.argv.slice(2);
  const run = async () => {
    switch (command) {
      case 'all':
        return getAllBooks();
      case 'isbn':
        return getBookByISBN(args[0]);
      case 'author':
        return getBooksByAuthor(args.join(' '));
      case 'title':
        return getBooksByTitle(args.join(' '));
      case 'review':
        return getBookReview(args[0]);
      default:
        throw new Error('Usage: node general.js all|isbn <isbn>|author <name>|title <title>|review <isbn>');
    }
  };

  run()
    .then((data) => console.log(JSON.stringify(data, null, 2)))
    .catch((error) => {
      console.error(error.response ? error.response.data : error.message);
      process.exitCode = 1;
    });
}
