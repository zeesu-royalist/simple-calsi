const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h3>Wellcome to our Calci website</h3>
        <form action="result" method="GET">
            <input type='number' name="num1">
            x
            <input type='number' name="num2">
            <button type='submit'>Multiply</button>
        </form>
        `)
})

app.get('/result', (req, res) => {
    const number1 = req.query.num1;
    const number2 = req.query.num2;
    
    const result = number1 * number2;
    res.send(`<h2>Your result is : ${result}</h2>
        <a href="/">Back to home</a>`)
})

app.listen(3000, () => {
    console.log(`\nServer is running .......`)
})