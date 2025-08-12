
// to find all:
 db.players.find()


// only first
db.players.findone()

// to find specific first_name
db.players.find({firstName : "Yuvraj"})


// to update ***
db.players.updateOne({email: 'yuvraj@example.com'} , {$set: {phone : "+919697949435"} })


// to update many
db.players.updateMany(
    { email : { $in :["yuvraj@example.com", "dhawan@example.com"]} },
    { $set : {phone : "+911111111111" }}

)

// to all change adree city delhi to new Dlehi
db.players.updateMany(
  { "address.city": "Delhi" },
  { $set: { "address.city": "New Delhi" } }
)

// upsert  *** -- add a new document if not there
db.players.updateOne({email: 'Amoithab@example.com'} , {$set: {phone : "+919697949435"}} , {upsert : true})

// deleteOne and DeleteMany
db.players.deleteOne({ email: 'Amoithab@example.com'})

// to delete many
db.players.deleteMany({
  email: { $in: ["amitabh@example.com", "sachin@example.com"] }
})

// to delete all
db.players.deleteMany({})



//  **************** Aggreagtor  *************************
//  aggregate functions must ude  []
//  $match , $group , $project, $limit , $count $sort


/*
| Stage                          | Purpose                               | Example Use               |
| ------------------------------ | ------------------------------------- | ------------------------- |
| `$match`                       | Filter documents                      | Like SQL `WHERE`          |
| `$group`                       | Group by field and apply aggregations | Like SQL `GROUP BY`       |
| `$project`                     | Show/hide/transform fields            | Like SQL `SELECT`         |
| `$sort`                        | Sort documents                        | Like SQL `ORDER BY`       |
| `$limit`                       | Limit the number of results           | Like SQL `LIMIT`          |
| `$count`                       | Count documents                       | Like `COUNT(*)`           |
| `$sum`, `$avg`, `$min`, `$max` | Aggregation operations in `$group`    | Totals, averages, min/max |


*/
// count  // give stotal players
db.players.aggregate([
  { $count: "totalPlayers" }
])

// Example 2: Group players by city and count
// $group stage, the _id field is required — it tells MongoDB what to group by.
db.players.aggregate([
    { 
        $group : { 
            _id : "$address.city" ,
            count : { $sum :1}

        }
    }
])


db.players.aggregate([
    {$group : {
        _id: "$adress.city",
        count: { $sum :1}
    }}
])


// Example 3: Average phone number length (just for demo)
db.players.aggregate([
  {
    $group: {
      _id: null,
      avgLength: { $avg: { $strLenCP: "$phone" } }
    }
  }
])

//Example 4: List only player names (project firstName and lastName only)
// project is like select we can exculde bu giving 0
db.players.aggregate([
  {
    $project: {
      _id: 0,
      fullName: { $concat: ["$firstName", " ", "$lastName"] }
    }
  }
])

// with project only email
db.players.aggregate([
    {$project : {
        _id:0,
        email:1
    }}
])


//Example 5: Players from India, sorted by city
db.players.aggregate([
  { $match: { "address.country": "India" } },
  { $sort: { "address.city": 1 } }
])


// sort it by last name  -> it will give lal value
db.players.aggregate([
    {$sort : {"lastName": 1}}
])



// by using prject it only show last_name
db.players.aggregate([
     {$project : {
        _id:0,
        lastName:1
    }},
    {$sort : {"lastName": 1}}
])


// match is similar to like where command // like where lst_name is Tendulakr
db.players.aggregate([
    {$match : {lastName: 'Tendulkar'}}
])


db.players.aggregate([
  { $match: { "address.city": "Delhi" } },
  { $sort: { "firstName": 1 } }
])


// ******************* Look up *********************
// in mongo DB we dont have primary key and foriegn key but we can refrence the objectid of one to another 
// it works similar as foreign key


db.playerStats.insertMany([
  {
    "playerId": ObjectId("68849cf46060eb66cd19712e"),
    "matchesPlayed": 250,
    "runsScored": 12000,
    "averageRunsPerMatch": 48.00
  },
  {
    "playerId": ObjectId("68849d456060eb66cd197135"),
    "matchesPlayed": 200,
    "runsScored": 10500,
    "averageRunsPerMatch": 52.50
  },
  {
    "playerId": ObjectId("68849d4d6060eb66cd197136"),
    "matchesPlayed": 350,
    "runsScored": 10000,
    "averageRunsPerMatch": 28.57
  }
]);


db.players.aggregate([
    { $lookup : {
                from:"playerStats",
                localField:"_id",
                foreignField:"playerId",
                as:"Stattics"
    }}
])


// output :
// if matches => Stattics [...] if not Stattics =[ ] (empty)
/*
{
  _id: ObjectId('68849d4d6060eb66cd197136'),
  firstName: 'Virat',
  lastName: 'Kohli',
  email: 'virat.kohli@example.com',
  phone: '+911234567901',
  address: {
    street: '18 Delhi Drive',
    city: 'Delhi',
    state: 'DL',
    postalCode: '110001',
    country: 'India'
  },
  Stattics: [
    {
      _id: ObjectId('6884b3526060eb66cd197139'),
      playerId: ObjectId('68849d4d6060eb66cd197136'),
      matchesPlayed: 350,
      runsScored: 10000,
      averageRunsPerMatch: 28.57
    }
  ]
}
  */

