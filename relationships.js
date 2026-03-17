

/****************************** */
/*
studenents = [{_id, name, email, address}]
subjects  ==> {_id, name, max_grade, content}

many students study many subjects 

/// case01

studenents = [{_id, name, email, address, subjects: [{}, {} , {}]}]


// case 02

subjects  ==> {_id, name, max_grade, content, students: [{}, {}, {}]}

// case 03 

studenents = [{_id, name, email, address, subjects: [{}, {} , {}]}]
subjects  ==> {_id, name, max_grade, content, students: [{}, {}, {}]}

// case 04 optimal in storage
studenents = [{_id, name, email, address,}]
subjects  ==> {_id, name, max_grade, content }
students_subjects = [{sub_id, std_id, grade, }]


//  case 05 
info 90% will not change 
studenents = [{_id, name, email, address, subjects : [{_id,name}, {}]}]
subjects  ==> {_id, name, max_grade, content }


*/

// search 

// create collection subjects

db.subjects.insertMany([
    {
        "_id": 1,
        "name": "Python",
        "maxGrade": 100
    },
    {
        "_id": 2,
        "name": "Mongo",
        "maxGrade": 100
    },
    {
        "_id": 3,
        "name": "Cloud",
        "maxGrade": 100
    },
    {
        "_id": 4,
        "name": "Ruby",
        "maxGrade": 100
    }
])



db.students.insertMany(
    [
        {
            _id: 1,
            name: "Ahmed",
            track: "Mearn",
            subjects: [1, 2, 5]
        },
        {
            _id: 2,
            name: "Ali",
            track: "Mearn",
            subjects: [1, 4, 3]
        },
        {
            _id: 3,
            name: "Test",
            track: "Mearn",
            subjects: [1, 2]
        },
        {
            _id: 4,
            name: "new",
            track: "Mearn",
            subjects: [3, 4]
        }


    ]
)


/// display studentname, subjects names 

db.students.find({
    name: { $exists: true },
    subjects: { $exists: true },

}, { name: 1, subjects: 1 }).forEach((document) => {
    // print(document.name)
    sub_names = ""
    std_subjects = document.subjects
    std_subjects.forEach((sub) => {
        subb = db.subjects.findOne({ _id: sub }, { name: true })
        if (subb) {
            // print(subb.name)
            sub_names += ` ${subb.name}`
        } 
    })
      print(`${document.name}  ${sub_names}` )
})


//   subb=db.subjects.findOne({_id:sub}, {name:true})
//         sub_names += subb.name



all_subjects = db.subjects.find({}, {_id:1, name:1 }).toArray()

db.students.find({
    name: { $exists: true },
    subjects: { $exists: true },

}, { name: 1, subjects: 1 }).forEach((document) => {
    // print(document.name)
    sub_names = ""
    std_subjects = document.subjects
    std_subjects.forEach((sub) => {
        subb = all_subjects.find((this_subject => sub==this_subject._id ))
        if (subb) {
            // print(subb.name)
            sub_names += ` ${subb.name}`
        } 
    })
      print(`${document.name}  ${sub_names}` )
})










