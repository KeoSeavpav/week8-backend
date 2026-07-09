import express from 'express';
import { borrowBook } from '../controllers/libraryController.js';
// import the other controller functions you wrote (returnLoan, getMemberLoans, rateBook, getAverageRating)

const router = express.Router();

router.post('/loans', borrowBook);   // post
// YOUR CODE HERE — register the remaining 4 routes from the table above

export default router;