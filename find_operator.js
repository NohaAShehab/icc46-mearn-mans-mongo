
/***************** Comparison operator****************************** */

db.instructors.find(
    {
        age: { $gt: 22 }
    },
    {
        age: 1,
        firstName: 1
    }
)


db.instructors.find(
    {
        age: { $gte: 22 }
    },
    {
        age: 1,
        firstName: 1
    }
)

/**************************Logical operator ********************** */

// select salary, firstName, age from instructors where salary=3600 and age=21;
db.instructors.find(
    {
        salary: 3600,
        age: 21
    },
    { salary: 1, firstName: 1, age: 1 }
)


// use and operator ?// top level operators 
db.instructors.find(
    {
        $and: [
            { salary: 3600 },
            { age: 21 }
        ]
    },
    {
        salary: 1, firstName: 1, age: 1
    }
)


// salary 3600 or age 21 

db.instructors.find(
    {
        $or: [
            { salary: 3600 },
            { age: 21 }
        ]
    },
    {
        salary: 1, firstName: 1, age: 1
    }
)



///************************* Array operators************************** */

instructor = {
    "_id": 6,
    "firstName": "noha",
    "lastName": "hesham",
    "age": 21,
    "salary": 3500,
    "address": {
        "city": "cairo",
        "street": 10,
        "building": 8
    },   // embedded object represent relationship 
    "courses": [
        "js",
        "mvc",
        "signalR",
        "expressjs"
    ]
}



/////////////// size 
// get insturctors size of courses = 3 ?

db.instructors.find(
    {},
    { firstName: 1, courses: 1 }
)

db.instructors.find(
    {
        courses: { $size: 3 }
    },
    { firstName: 1, courses: 1 }
)

// insert these documents 

db.instructors.insertMany([
    {
        "_id": 16.0,
        "firstName": "Noha",
        "lastName": "Shehab",
        "age": 33.0,
        "salary": 3600.0,
        "address": {
            "city": "cairo",
            "street": 20.0,
            "building": 8.0
        },
        "courses": [
            "Ecma Script 6",
            "mvc",
            "signalR",
            "expressjs"
        ],
        "subjects": [
            5.0,
            32.0,
            40.0,
            3.0
        ]
    }
    ,
    {
        "_id": 200.0,
        "firstName": "Test",
        "lastName": "Insturctor",
        "age": 33.0,
        "salary": 3600.0,
        "address": {
            "city": "cairo",
            "street": 20.0,
            "building": 8.0
        },
        "courses": [
            "Ecma Script 6",
            "mvc",
            "signalR",
            "expressjs"
        ],
        "subjects": [
            12.0,
            120.0,
            30.0
        ]
    }
])


/// get instructors -->  js ??


db.instructors.find(
    {
        courses: 'js'   // courses is array, courses:'js' search for documents
        // with values contains js 
    },
    {
        courses:1, 
        firstName:1 
    }
)

db.instructors.find(
    {
        courses: ['js', 'es6']    // search for documents that contains courses
        // exact ['js', 'es6'] only 
    },
    {
        courses:1, 
        firstName:1 
    }
)

// all operator 
db.instructors.find(
    {
        courses:    {
            $all:  ['js', 'es6']
        }
    },
    {
        courses:1, 
        firstName:1 
    }
)


// elementMatch ??

db.instructors.find(
    {
        subjects:   {
            $elemMatch: {$gt : 100}
        }
    },
    {
        subjects:1, 
        firstName:1 
    }
)
/***************Dealing with embedded objects **********  */
db.instructors.find(
    {
       address : "cairo"
    },
    {
        address:1, 
        firstName:1 
    }
)


db.instructors.find(
    {
       address.city : "cairo"
    },
    {
        address:1, 
        firstName:1 
    }
)


db.instructors.find(
    {
       'address.city' : "cairo"
    },
    {
        address:1, 
        firstName:1 
    }
)

//

db.instructors.find(
    {
       'address.city' : "cairo"
    },
    {
        'address.city':1, 
        firstName:1 
    }
)

// -----------------------------------------

/// ************************* Element operator *************************

db.instructors.insertOne({
    _id: 101, 
    firstName: 'Akram', 
    salary : 'oneMillion'
})


db.instructors.insertOne(
    {
        firstName: "AbdAllah",
        age: 22
    }
)

/////  check property exists or not ??
summ = 0
db.instructors.find(
    {
        salary: {$exists: true }
    }, 
    {
        salary:1,
        _id: 1 
    }
).forEach(document => {

        summ += document.salary;
});

print(`total = ${summ}`)


// datatype of property value --> number , string 
summ = 0
db.instructors.find(
    {
        salary: {$type: 'number'  }
    }, 
    {
        salary:1,
        _id: 1 
    }
).forEach(document => {

        summ += document.salary;
});

print(`total = ${summ}`)



// evaluation operators 



db.instructors.find(
    {
        firstName: {$regex: /^noha/, $options: "i"  }
    }, 
    {
        firstName:1,
        _id: 1 
    }
)


// expr 

db.instructors.find(
    {
        $expr: {$gt : ["$_id", "$age"]}
    }
)

db.instructors.find(
    {
       age: {$exists: true},
        $expr: {$gt : ["$_id", "$age"]}
    }
)