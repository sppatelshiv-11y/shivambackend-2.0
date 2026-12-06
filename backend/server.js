 import express from 'express';

const app = express();

 app.use((req, res, next) => {
     res.header('Access-Control-Allow-Origin', '*');
     next();
 });

app.get('/', (req, res) => {
    res.send('hello world');
});

// Get a list of 5 jokes
app.get('/jokes', (req, res) => {
     res.json([
         {
             id: 1,
             title: "Teacher: Homework kahan hai? Student: Sir, homework bhi online class ki tarah offline ho gaya! 😂"
         }
     ]);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server at http://localhost:${port}`);
});

// Sirf .js file mein hi import/export use nahi hote;
// Node.js mein import/export use karne ke liye package.json mein
// "type": "module" likhna hota hai.