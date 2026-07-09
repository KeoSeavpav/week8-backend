import { Op } from 'sequelize';
import sequelize from '../config/database.js';
import LibraryBook from '../models/LibraryBook.js';

await sequelize.sync({ force: true });
await LibraryBook.bulkCreate([
  {
    title: "Clean Code",
    author: "Robert Martin",
    publishedYear: 2008,
    pages: 464,
    price: 45,
    stock: 3,
    genre: "non-fiction"
  },
  {
    title: "The Hobbit",
    author: "J.R.R Tolkien",
    publishedYear: 1937,
    pages: 310,
    price: 15,
    stock: 5,
    genre: "fiction"
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    publishedYear: 1965,
    pages: 412,
    price: 25,
    stock: 0,
    genre: "sci-fi"
  },
  {
    title: "Biography of Steve Jobs",
    author: "Walter Isaacson",
    publishedYear: 2011,
    pages: 656,
    price: 30,
    stock: 2,
    genre: "biography"
  },
  {
    title: "JavaScript Guide",
    author: "John Smith",
    publishedYear: 2020,
    pages: 350,
    price: 20,
    stock: 10,
    genre: "non-fiction"
  },
  {
    title: "Harry Potter",
    author: "J.K Rowling",
    publishedYear: 1997,
    pages: 320,
    price: 12,
    stock: 0,
    genre: "fiction"
  }
]);


// 1. Books that cost strictly more than $20
const expensive = await LibraryBook.findAll({
  where: { price: { [Op.gt]: 20 } },   // gt
});

// 2. Books that cost $20 or less
const affordable = await LibraryBook.findAll({
  where: { price: { [Op.lte]: 20 } },   // lte
});

// 3. Books with a price between $10 and $30 (inclusive)
const midRange = await LibraryBook.findAll({
  where: { price: { [Op.between]: [10,30] } },   // 10, 30
});

// 4. Books that are out of stock
const outOfStock = await LibraryBook.findAll({
  where: { stock:0 },   // 0
});

console.log('Expensive:', expensive.length);
console.log('Affordable:', affordable.length);
console.log('Mid-range:', midRange.length);
console.log('Out of stock:', outOfStock.length);