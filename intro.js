

/**
 * the first time you connect to mongodb --> by default you are connect to db test ???
 * 
 * 
 * 
 */

// -1 show datatbases
show dbs

// admin, local , config  ()??
// what is test ?

// in mongodb , db is not created untill you add data in ?




// create database 
use mearn;


//- create our first collection 
db.createCollection("students")


//- create documents with different structure 
// document is bson (json like object) --> binary json
db.students.insertOne({
    firstName: "Mohamed",
    lastName: "Kamel",
    faculty: "CS",
    year: 2023
})

db.students.insertOne({
    fullName: "Mohamed Nasr",
    salary: 3000,
    city: "Manzla"
})

db.students.insertOne({
    firstName: "Mariam",
    hoppies: ["Photography", "Writing"]
})

//- retreive the created documents.

db.students.find()
// select * from students;

// js env ==> engine wiredTiger ? ---> in mongosh interface you can write pure js 
// all the operation you can do on browser , you can apply on the mongosh except
// dom operations 

//let's create instructors collection with the following info 

let instructorsArray = [{
    _id: 6, firstName: "noha", lastName: "hesham",
    age: 21, salary: 3500,
    address: { city: "cairo", street: 10, building: 8 },
    courses: ["js", "mvc", "signalR", "expressjs"]
},

{
    _id: 7, firstName: "mona", lastName: "ahmed",
    age: 21, salary: 3600,
    address: { city: "cairo", street: 20, building: 8 },
    courses: ["es6", "mvc", "signalR", "expressjs"]
},

{
    _id: 8, firstName: "mazen", lastName: "mohammed",
    age: 21, salary: 7040,
    address: { city: "Ismailia", street: 10, building: 8 },
    courses: ["asp.net", "mvc", "EF"]
},

{
    _id: 9, firstName: "ebtesam", lastName: "hesham",
    age: 21, salary: 7500,
    address: { city: "mansoura", street: 14, building: 3 },
    courses: ["js", "html5", "signalR", "expressjs", "bootstrap"]
}

    , {
    "_id": 10,
    "firstName": "badr",
    "lastName": "ahmed",
    "age": 22.0,
    "salary": 5550.0,
    "address": {
        "city": "cairo",
        "street": 10.0,
        "building": 8.0
    },
    "courses": [
        "sqlserver",
        "mvc",
        "signalR",
        "asp.net"
    ]
},
{
    "_id": 2,
    "firstName": "mona",
    "lastName": "mohammed",
    "age": 21.0,
    "salary": 3600.0,
    "address": {
        "city": "mansoura",
        "street": 20.0,
        "building": 18.0
    },
    "courses": [
        "es6",
        "js",
        "mongodb",
        "expressjs"
    ]
},
{
    "_id": 3, // this is the primary key of the document 
    "firstName": "mazen",
    "lastName": "ali",
    "age": 30.0,
    "salary": 7010.0,
    "address": {
        "city": "cairo",
        "street": 10.0,
        "building": 5.0
    },
    "courses": [
        "asp.net",
        "mvc",
        "EF"
    ]
},
{
    "_id": 4,
    "firstName": "ebtesam",
    "lastName": "ahmed",
    "age": 28.0,
    "salary": 6200.0,
    "address": {
        "city": "mansoura",
        "street": 14.0,
        "building": 7.0
    },
    "courses": [
        "js",
        "html5",
        "signalR",
        "expressjs",
        "bootstrap",
        "es6"
    ]
}];


// create collection instructors, 
// insert the documents specified in instructorsArray
db.instructors.insertMany(instructorsArray)

/// All documents in Mongodb must have primary key _id 
// if add it ok, if not mongo will add it with type object_id

db.instructors.insertOne({
    firstName:"noha",
    lastName: "Sheheb",
    _id : "instructor_one"
})


/////// NO SCHEMA

db.instructors.find()  // select * from instructors 


db.instructors.find(
    {}, // condition ? id  = 6
    {} // select which fields ?
)

// select firstName from instructors where _id = 6;
db.instructors.find(
    {
        _id:6  
    }, 
    {
        firstName: 1
    }
)

// select firstName from instructors ; 

db.instructors.find(
    {
      
    },  // condition
    {
        firstName: 1, 
        lastName: 1
    } // projection ? contains the fields you want to retrieve 
)

// please exclude the id ?
db.instructors.find(
    {
      
    },  // condition
    {
        firstName: 1, 
        lastName: 1, 
        _id: 0
    } // projection ? contains the fields you want to retrieve 
) 


// findOne ?
db.instructors.findOne()