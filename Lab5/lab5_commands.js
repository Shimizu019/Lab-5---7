// Laboratory 5: MongoDB
// Run once in mongosh against a fresh lab database. This script does not delete existing data.

use('school');
if (!db.getCollectionNames().includes('students')) {
  db.createCollection('students');
}

// Step 2: Insert 10 students with an array and an embedded address object.
db.students.insertOne({
  name: 'Maria Santos', age: 19, course: 'BSIT',
  grades: [90, 88, 92],
  address: { city: 'San Pablo', province: 'Laguna' }
});

db.students.insertMany([
  { name: 'Juan Dela Cruz', age: 18, course: 'BSCS', grades: [85, 80, 78], address: { city: 'Calamba', province: 'Laguna' } },
  { name: 'Ana Reyes', age: 20, course: 'BSIT', grades: [95, 93, 97], address: { city: 'Lucena', province: 'Quezon' } },
  { name: 'Mark Garcia', age: 21, course: 'BSIS', grades: [75, 82, 79], address: { city: 'Batangas City', province: 'Batangas' } },
  { name: 'Liza Mendoza', age: 18, course: 'BSCS', grades: [88, 91, 86], address: { city: 'Santa Rosa', province: 'Laguna' } },
  { name: 'Paolo Rivera', age: 19, course: 'BSIT', grades: [70, 75, 72], address: { city: 'San Pablo', province: 'Laguna' } },
  { name: 'Kim Torres', age: 22, course: 'BSIS', grades: [83, 85, 80], address: { city: 'Tanauan', province: 'Batangas' } },
  { name: 'Carla Bautista', age: 20, course: 'BSCS', grades: [92, 89, 94], address: { city: 'Calamba', province: 'Laguna' } },
  { name: 'Rico Aquino', age: 19, course: 'BSIT', grades: [80, 78, 84], address: { city: 'Lucena', province: 'Quezon' } },
  { name: 'Jenny Cruz', age: 21, course: 'BSIS', grades: [87, 90, 85], address: { city: 'Sto. Tomas', province: 'Batangas' } }
]);
db.students.countDocuments();

// Step 3: Filter, project, and sort BSIT students older than 18.
db.students.find(
  { age: { $gt: 18 }, course: 'BSIT' },
  { _id: 0, name: 1, age: 1, course: 1 }
).sort({ name: 1 });

// Show the two oldest students; name resolves the tie at age 21.
db.students.find({}, { _id: 0, name: 1, age: 1 }).sort({ age: -1, name: 1 }).limit(2);

// Step 4: Query operators ($in, $and, $or, and $regex).
db.students.find({ course: { $in: ['BSCS', 'BSIS'] } }, { _id: 0, name: 1, course: 1 });

// Explicit $and example combining age and course conditions.
db.students.find(
  { $and: [{ age: { $gte: 19 } }, { course: 'BSIT' }] },
  { _id: 0, name: 1, age: 1, course: 1 }
);

db.students.find(
  { $or: [{ age: { $lt: 19 } }, { 'grades.0': { $gte: 95 } }] },
  { _id: 0, name: 1, age: 1, grades: 1 }
);
db.students.find({ name: { $regex: /^M/ } }, { _id: 0, name: 1 });

// Step 5: Update embedded data, add an array value, and increment BSIT ages.
db.students.updateOne(
  { name: 'Maria Santos' },
  { $set: { 'address.city': 'Los Banos' } }
);
db.students.updateOne(
  { name: 'Ana Reyes' },
  { $push: { honors: "Dean's Lister" } }
);
db.students.updateMany({ course: 'BSIT' }, { $inc: { age: 1 } });

// Step 6: Insert temporary test records and remove both.
db.students.insertMany([
  { name: 'Temp One', age: 17, course: 'TEST', grades: [0] },
  { name: 'Temp Two', age: 17, course: 'TEST', grades: [0] }
]);
db.students.deleteOne({ name: 'Temp One' });
db.students.deleteMany({ course: 'TEST' });

// Step 7: Average grade per course for students aged 18 or older.
db.students.aggregate([
  { $match: { age: { $gte: 18 } } },
  { $project: { course: 1, avgGrade: { $avg: '$grades' } } },
  { $group: { _id: '$course', courseAverage: { $avg: '$avgGrade' }, students: { $sum: 1 } } },
  { $sort: { courseAverage: -1 } }
]);

// Step 8: Compare the query plan before and after adding a name index.
db.students.find({ name: 'Ana Reyes' }).explain('executionStats');
db.students.createIndex({ name: 1 });
db.students.find({ name: 'Ana Reyes' }).explain('executionStats');

// Final check: expect 10 students and the _id_ and name_1 indexes.
db.students.countDocuments();
db.students.getIndexes();
