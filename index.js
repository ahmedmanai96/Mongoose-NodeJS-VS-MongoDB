require('dotenv').config();
const mongoose = require('mongoose');

// 1. Install and setup connection
// The URI is pulled from your .env file
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected successfully!"))
  .catch(err => console.error("Database connection error:", err));

// 2. Create the Person Prototype (Schema)
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

// Create the Model
const Person = mongoose.model('Person', personSchema);

// 3. Create and Save a Record
const p1 = new Person({ 
  name: 'Alex Developer', 
  age: 25, 
  favoriteFoods: ['Pizza', 'Tacos'] 
});

p1.save()
  .then(savedPerson => {
    console.log("Task 3: Record Saved ->", savedPerson);
    
    // We use the ID of this saved person for the next specific ID tasks
    const personId = savedPerson._id;

    // 7. Perform Classic Updates (Find, Edit, then Save)
    return Person.findById(personId)
      .then(foundPerson => {
        foundPerson.favoriteFoods.push("hamburger");
        return foundPerson.save();
      })
      .then(updatedPerson => {
        console.log("Task 7: Added Hamburger ->", updatedPerson);
        
        // 9. Delete One Document Using findByIdAndDelete
        return Person.findByIdAndDelete(personId);
      })
      .then(deletedDoc => {
        console.log("Task 9: Person Deleted by ID ->", deletedDoc);
      });
  })
  .catch(err => console.error("Error in ID-based tasks:", err));

// 4. Create Many Records with model.create()
const arrayOfPeople = [
  { name: 'Mary', age: 22, favoriteFoods: ['Burritos', 'Salad'] },
  { name: 'John Doe', age: 30, favoriteFoods: ['Sushi'] },
  { name: 'Mary Smith', age: 45, favoriteFoods: ['Steak'] }
];

Person.create(arrayOfPeople)
  .then(createdPeople => {
    console.log("Task 4: Many People Created ->", createdPeople);

    // 5. Use model.find() to Search by Name
    return Person.find({ name: 'Mary' });
  })
  .then(foundMarys => {
    console.log("Task 5: Found all 'Mary' ->", foundMarys);

    // 6. Use model.findOne() to Search by Food
    return Person.findOne({ favoriteFoods: 'Sushi' });
  })
  .then(sushiLover => {
    console.log("Task 6: Found one Sushi lover ->", sushiLover);
  })
  .catch(err => console.error("Error in creation/search tasks:", err));

// 8. New Updates Using findOneAndUpdate
Person.findOneAndUpdate({ name: 'John Doe' }, { age: 20 }, { new: true })
  .then(updatedJohn => console.log("Task 8: John's age updated to 20 ->", updatedJohn))
  .catch(err => console.error(err));

// 10. Delete Many Documents (All people named Mary)
Person.deleteMany({ name: /Mary/ }) // This uses a regex to catch any name containing "Mary"
  .then(result => console.log("Task 10: Delete Many 'Mary' result ->", result))
  .catch(err => console.error(err));

// 11. Chain Search Query Helpers
Person.find({ favoriteFoods: "Burritos" })
  .sort({ name: 1 })
  .limit(2)
  .select("-age") // Use minus sign to hide age
  .exec()
  .then(data => console.log("Task 11: Chained Search (Burritos) ->", data))
  .catch(err => console.error(err));