const express = require('express');
const helmet = require('helmet');
const app = express();

app.use(helmet()); // Enable default Helmet protection
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"], // Only allow scripts from same origin
    }
  })
);

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');


// // check this in browser http://localhost:3000/?name=<script>alert('XSS')</script>
// when i send this it is handles by helmet by contentSecurityPolicy and en ejs <h1>Hello, <%= name %></h1>


app.get('/', (req, res) => {
  const name = req.query.name || 'Guest';
  res.render('index', { name });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
