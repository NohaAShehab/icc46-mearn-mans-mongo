

db.instructors.find()

db.instructors.aggregate(
    [
        {}, // stages 
        {}
    ]
)

// 1- match ?

db.instructors.aggregate(
    [
        {

            $match: { _id: { $gt: 6 } }

        }
    ]
)

// 2- sort 
db.instructors.aggregate(
    [
        {

            $match: { _id: { $gt: 6 } }

        },
        {
            $sort: { firstName: 1, lastName: 1 }
        }
    ]
)

// projection
db.instructors.aggregate(
    [
        {

            $match: { _id: { $gt: 6 } }

        },
        {
            $sort: { firstName: 1, lastName: 1 }
        },
        {

            $project: {
                firstName: 1,
                lastName: 1,
                salary: 1,
                annual_salary: { $multiply: ['$salary', 12] }
            }
        }
    ]
)

// 
db.instructors.aggregate(
    [
        {

            $match: { _id: { $gt: 6 }, salary: { $type: "number" } }

        },
        {
            $sort: { firstName: 1, lastName: 1 }
        },
        {

            $project: {
                firstName: 1,
                lastName: 1,
                salary: 1,
                annual_salary: { $multiply: ['$salary', 12] }
            }
        }
    ]
)


/// $out
db.instructors.aggregate(
    [
        {

            $match: { _id: { $gt: 6 }, salary: { $type: "number" } }

        },
        {
            $sort: { firstName: 1, lastName: 1 }
        },
        {

            $project: {
                firstName: 1,
                lastName: 1,
                salary: 1,
                annual_salary: { $multiply: ['$salary', 12] }
            }
        },
        {
            $out: "inst_salaries"
        }
    ]
)

// 
db.instructors.aggregate(
    [
        {

            $match: { _id: { $gt: 6 }, salary: { $type: "number" } }

        },
        {
            $sort: { firstName: 1, lastName: 1 }
        },
        {

            $project: {
                firstName: 1,
                lastName: 1,
                salary: 1,
                annual_salary: { $multiply: ['$salary', 12] },
                _id: 0   // DON'T DO THIS
            }
        },
        {
            $out: "inst_salaries"
        }
    ]
)



///////////////////////////////////////////////////////////////////////

/// --------------------- Group operator ----------------------------
db.instructors.aggregate(
    [
        {

            $match: {
                _id: { $gt: 6 }, salary: { $type: "number" },

                age: { $exists: true }
            }

        },
        {
            $group: {
                _id: '$age', 
                no_of_instructors: {$sum: 1},   // count, 
                total_salaries: { $sum : "$salary"}, 
                minsal : {$min : "$salary"},
                maxsala : {$max : "$salary"},
                avgsal : {$avg : "$salary"}
            }
        }, 
        {
            $project: {
                no_of_instructors:1, 
                age : "$_id",
                _id:0 , 
                total_salaries: 1, 
                minsal:1 , 
                maxsala: 1,
                avgsal: 1
               
            }
        }
    ]
)











///////////////////////////////////////////////////////

/// $lookup


db.students.aggregate(
    [
        {
            $match : {subjects: {$exists: true}}
        },
        {
            $lookup: {
                from : "subjects", /// other collection we need to get data from
                localField: 'subjects', // the fk field I have in students collection
                foreignField: "_id", /// the field that localfield refers to
                as : "student_subject"
            }
        }
    ]
)

db.students.insertOne({
    _id: 100,
    name: "Ali", 
    subjects: [5,6]
})

db.students.aggregate(
    [
        {
            $match : {subjects: {$exists: true}}
        },
        {
            $lookup: {
                from : "subjects", /// other collection we need to get data from
                localField: 'subjects', // the fk field I have in students collection
                foreignField: "_id", /// the field that localfield refers to
                as : "student_subject"
            }
        }, 
        {
            $project: {
                name:1, 
                student_subject:1 
            }
        }
    ]
)