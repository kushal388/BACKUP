const express = require("express")

const app = express();

// redirect..
app.get('/old-route', (req, res) => {
  res.redirect('/new-route');
});

app.get('/new-route', (req, res) => {
  res.send('You have been redirected to the new route.');
});

// app.get('/files/:fileId?', (req, res) => {
//   const fileId = req.params.fileId;
//    res.send(`File ID is: ${fileId}`);
// //   if (fileId) {
//     res.send(`File ID is: ${fileId}`);
//   } 
//   else {
//     res.send('No file ID provided.');
//   }
// });

// app.get("/login/:name?",(req,res) => {
    // const userName = req.params.name
    // const userName = req.params.name || "Guest"
    //  if(!userName){
    //     userName = "guest"
    //   }
//     res.send(`welcome to login you user name is ${userName} !!!!!`)
// })



// const loginCheck =(req,res,next) =>{
//     if(req.query.isLoggedIn === 'true'){
//         next()
//     }else{
//         res.status(404).send("acess denied")
//     }
// }

// app.get('/login', loginCheck, (req, res) => {
//   res.send('Welcome to the login page!');
// });


// URL: /search?q=express&sort=asc
app.get('/search', (req, res) => {
  const searchTerm = req.query.q;
  const sortOrder = req.query.sort;
  res.send(`Searching for: ${searchTerm}, sorted by: ${sortOrder}`);
});

// for rq.body and query
// app.use(express.json()); // For JSON body
// app.use(express.urlencoded({ extended: true })); // For form data


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});