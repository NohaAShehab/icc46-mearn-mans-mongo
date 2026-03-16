
// forEach works with arrays in js ??
db.instructors.find().forEach(document => {
    print(document.firstName)
});

db.instructors.find().constructor.name // cursor 

// min, max, sum, avg /

min = 21454235235523
max = 0
summ = 0
counter = 0


db.instructors.find().forEach(document => {
    if (document.salary) {
        salary = document.salary
        summ += salary;
        if (salary < min) { min = salary }
        if (salary > max) { max = salary }
        counter += 1
    }
});
print(`min = ${min}`)
print(`max = ${max}`)
print(`total = ${summ}`)
avg = summ/ counter
print(`avg= ${avg} `)

////

salaries = []

db.instructors.find().forEach(document => {
    if (document.salary) {
      salaries.push(document.salary)
    }
});

// array operations --> array ?

// mongo knows that in most of case you need to iterate over the cursor -->
// allow using forEach() on result

// if you need to use the js func. on the returned resultset ---> 
// you must cast the result to be array ?

db.instructors.find().toArray()