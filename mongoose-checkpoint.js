// so dis da Import of tha required packages
const mongoose = require("mongoose");
require("dotenv").config(); // Load environment variables from .env

// 2. Connect to MongoDB Atlas using URI from .env
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ================================
// Define Schema and Model
// ================================

// 3. Person Schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // required string
  age: Number,
  favoriteFoods: [String], // array of strings
});

// 4. Create Person Model
const Person = mongoose.model("Person", personSchema);

// ================================
// Operations
// ================================

// 5. Create and Save a Record
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Bradley",
    age: 22,
    favoriteFoods: ["Pizza", "Chicken", "Rice"],
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person Saved:", data);
    done(null, data);
  });
};

// 6. Create Many Records
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Many People Created:", data);
    done(null, data);
  });
};

// 7. Find People by Name
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ People Found:", data);
    done(null, data);
  });
};

// 8. Find One by Favorite Food
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person Found:", data);
    done(null, data);
  });
};

// 9. Find by _id
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found by ID:", data);
    done(null, data);
  });
};

// 10. Classic Update (Find, Edit, Save)
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);

    person.favoriteFoods.push("Hamburger"); // Add new food
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated Person:", updatedPerson);
      done(null, updatedPerson);
    });
  });
};

// 11. Update with findOneAndUpdate
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }, // return updated doc
    (err, updatedDoc) => {
      if (err) return console.error(err);
      console.log("✅ Person Updated:", updatedDoc);
      done(null, updatedDoc);
    }
  );
};

// 12. Delete One by _id
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return console.error(err);
    console.log("✅ Person Removed:", removedDoc);
    done(null, removedDoc);
  });
};

// 13. Delete Many People
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("✅ People Removed:", result);
    done(null, result);
  });
};

// 14. Chain Search Query
const queryChain = (done) => {
  Person.find({ favoriteFoods: "Burritos" })
    .sort({ name: 1 }) // sort ascending
    .limit(2) // limit results
    .select("-age") // exclude age field
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("✅ Query Results:", data);
      done(null, data);
    });
};

// ================================
// Export Functions for Testing
// ================================
exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.createManyPeople = createManyPeople;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;
