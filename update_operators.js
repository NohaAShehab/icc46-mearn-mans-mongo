/// set operator  --> set value of existing property ??
// update instructors set salary = 10000 where _id = 6; 

db.instructors.updateOne(
    {
        _id: 6
    }, // select object 
    {
        $set : {salary: 10000}

    } // update operations
)



db.instructors.updateOne(
    {
        _id: 6
    }, // select object 
    {
        $set : {lastName: "Shehab"}

    } // update operations
)

// *****************************update embedded object 

db.instructors.updateOne(
    {
        _id: 6
    }, // select object 
    {
        $set : {'address.city': "Mansoura"}

    } // update operations
)
////////////////////////////////////////////////////////////////////////

db.instructors.updateOne(
    {_id:6},
    {
        $set : {firstName: "Noha"}
    }
)

// if property doesn't exist  
db.instructors.updateOne(
    {_id:6},
    {
        $set : {email: "nshehab@iti.gov.eg"}
    }
)


//----------------- upsert , update or insert  
db.instructors.updateOne(
    {_id:600}, // condition
    {
        $set : {email: "nshehab@iti.gov.eg", firstName : "Noha"}
    }, // update operation
    {
        upsert : true
    } // options of process
)


///---------------------- Rename property ? -----------

// alter table instructors alter column email rename to emailAddress ?


db.instructors.updateOne(
    {_id:6}, // condition
    {
      $rename: {'email': 'emailAddress'}
    }
)

// unset operator 

db.instructors.updateOne(
    {_id:6}, // condition
    {
      $unset: {'emailAddress': false }
    }
)

// -------------------------

db.instructors.updateOne(
    {_id:6}, // condition
    {
      $set: {'address.location': "Delta" }
    }
)

///////////////////////////////
// update instructors set salary = salary + 1000 where id = 6; ??

db.instructors.updateOne(
    {_id:6}, // condition
    {
      $inc: {salary: 1000 }
    }
)

////////////////////////////////////

db.instructors.updateOne(
    {_id:6}, // condition
    {
      $max: {salary: 20000 }
    }
)


// *****************************update array  content ??


// js --> javaScript 

// update element at known index 

db.instructors.updateOne(
    {_id:6}, // condition
    {
      $set: {'courses.0':'javaScript'  }
    }
)


// update element at unknown index ??

db.instructors.updateOne(
    {   
        _id:6,
        courses : "expressjs"
    }, // condition
    {
      $set: {'courses.$':'ExpressNodeJS'  }
    }
)


db.instructors.updateMany(
    {   
        courses : "expressjs"
    }, // condition
    {
      $set: {'courses.$':'ExpressNodeJS'  }
    }
)

/// add elements to array ??

db.instructors.updateOne(
    {
        _id: 6
    }, 
    {
        $push :{"courses" : "linux"}
    }
)


// add value if not exists 
db.instructors.updateOne(
    {
        _id: 6
    }, 
    {
        $addToSet :{"courses" : "django"}
    }
)


// pop value from array ?

db.instructors.updateOne(
    {
        _id: 6
    }, 
    {
        $pop :{"courses" : "linux"}
    }
)

db.instructors.updateOne(
    {
        _id: 6
    }, 
    {
        $pop :{"courses" : 5}
    }
)

db.instructors.updateOne(
    {
        _id: 6
    }, 
    {
        $pop :{"courses" : 1}
    }
)


////

db.instructors.updateOne(
    {
        _id: 6
    }, 
    {
        $pull :{"courses" : 'linux'}
    }
)
