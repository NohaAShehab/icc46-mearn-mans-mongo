


// check if schema --> has validation or not ??


// create collection with validation rules 

db.createCollection("users", {
    validator: {
        $jsonSchema: {
            bsonType: 'object',
            properties: {
                firstName: { bsonType: "string" },
                lastName: { bsonType: "string" },
            }
        } // json Schema
    } // validator
})


db.users.insertOne({
    firstName: 24
})


db.users.insertOne({
    firstName: "noha",
    age: 33
})


// update schema of existing collection ??
db.runCommand(
    {
        collMod: "users",
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                properties: {
                    firstName: { bsonType: "string" },
                    lastName: { bsonType: "string" },
                }
            } // json Schema
        } // validator

    }
)

///
db.runCommand(
    {
        collMod: "users",
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                properties: {
                    firstName: { bsonType: "string" },
                    lastName: { bsonType: "string" },
                    age: {
                        bsonType : "number",
                        minimum: 10
                    }
                }
            } // json Schema
        } // validator

    }
)


db.users.insertOne({age:5 , firstName: "Ali", city: "Mansoura"})

db.users.insertOne({city: "Mansoura"})

/////////////


db.runCommand(
    {
        collMod: "users",
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                properties: {
                    firstName: { bsonType: "string" },
                    lastName: { bsonType: "string" },
                    age: {
                        bsonType : "number",
                        minimum: 10
                    }, 
                    gender: {
                        bsonType: "string",
                        enum : ["male", "female"]
                    }
                }
            } // json Schema
        } // validator

    }
)


db.users.insertOne({gender: 'Female'})

//////////// define required fields ??

db.runCommand(
    {
        collMod: "users",
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                required: ["firstName"],
                properties: {
                    firstName: { bsonType: "string" },
                    lastName: { bsonType: "string" },
                    age: {
                        bsonType : "number",
                        minimum: 10
                    }, 
                    gender: {
                        bsonType: "string",
                        enum : ["male", "female"]
                    }
                }
            } // json Schema
        } // validator

    }
)


db.users.insertOne({gender: 'female', lastName:"test"})

db.users.insertOne({gender: 'female', lastName:"test", firstName: "Test"})




// prevent adding additional properties 
db.users.insertOne({gender: 'female', lastName:"test", firstName: "Test",
    city: "Mansoura"
})


db.runCommand(
    {
        collMod: "users",
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                required: ["firstName"],
                additionalProperties: false, 
                properties: {
                    firstName: { bsonType: "string" },
                    lastName: { bsonType: "string" },
                    age: {
                        bsonType : "number",
                        minimum: 10
                    }, 
                    gender: {
                        bsonType: "string",
                        enum : ["male", "female"]
                    }
                }
            } // json Schema
        } // validator

    }
)

/**
 * 
 * operatorName: 'additionalProperties',
        specifiedAs: { additionalProperties: false },
        additionalProperties: [ '_id' ]

 */


// to fix this issue 

db.runCommand(
    {
        collMod: "users",
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                required: ["firstName"],
                additionalProperties: false, 
                properties: {
                    _id : {},
                    firstName: { bsonType: "string" },
                    lastName: { bsonType: "string" },
                    age: {
                        bsonType : "number",
                        minimum: 10
                    }, 
                    gender: {
                        bsonType: "string",
                        enum : ["male", "female"]
                    }
                }
            } // json Schema
        } // validator

    }
)
db.users.insertOne({gender: 'female', lastName:"test", firstName: "Test",
    city: "Mansoura"
})


// id --> number 
db.runCommand(
    {
        collMod: "users",
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                required: ["firstName"],
                additionalProperties: false, 
                properties: {
                    _id : {bsonType: "number"},
                    firstName: { bsonType: "string" },
                    lastName: { bsonType: "string" },
                    age: {
                        bsonType : "number",
                        minimum: 10
                    }, 
                    gender: {
                        bsonType: "string",
                        enum : ["male", "female"]
                    }
                }
            } // json Schema
        } // validator

    }
)
db.users.insertOne({gender: 'female', lastName:"test", firstName: "Test"
})