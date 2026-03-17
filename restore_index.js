


db.product.find({
    brand_name: "Club"
})


db.product.find({
    brand_name: "Club"
}).explain("executionStats")



// create index on product --> brandname 

db.product.createIndex({brand_name: 1})