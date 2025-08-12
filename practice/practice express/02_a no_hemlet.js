const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');


// check this in browser http://localhost:3000/?name=<script>alert('XSS')</script>
// when you passsed this it is handle dbuy ejs index =><h1>Hello, <%= name %></h1> [look agter % sign in next line]
// but when it chaneged to <h1>Hello, <%- name %></h1>  [look agter % sign ABOVE LINE] ==> IT IS VULNERABLE


app.get('/', (req, res) => {
  const name = req.query.name || 'Guest';
  res.render('index', { name });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
