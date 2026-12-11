# Laboratory 5: MongoDB — Written Answers

## Q1. What is the difference between a collection in MongoDB and a table in a relational database?

A collection stores MongoDB documents, which are BSON records. Documents in the same collection do not have to use an identical structure, and a document can contain nested objects and arrays. A relational table stores rows organized around a defined set of columns and data types; relationships between tables are commonly represented with keys and joins.

## Q2. Why do we use dot notation (for example `address.city`) when updating an embedded field?

Dot notation identifies a nested field precisely. Updating `address.city` changes only the city value inside the address object and preserves its other fields, such as `address.province`. Setting `address` itself would replace the entire embedded object.

## Q3. What changed in the `explain()` output after the index was created, and why does it matter for large collections?

Before the index, the winning plan should use a collection scan (`COLLSCAN`), checking documents to find the matching name. After creating the `{ name: 1 }` index, the plan should use an index scan (`IXSCAN`), typically followed by a fetch (`FETCH`) to retrieve the full document. The number of examined documents should fall for this lookup. On a large collection, using an index can avoid reading most unrelated documents, reducing query work and improving response time. Exact stage details can vary by MongoDB version and query planner.

## Evidence to capture

Run `lab5_commands.js` in `mongosh` and capture terminal screenshots for the insert/count results (Step 2), query and operator results (Steps 3-4), update/delete results (Steps 5-6), aggregation results (Step 7), both `explain('executionStats')` results and index creation (Step 8), and the final count/index check. Screenshots should show the actual output from your MongoDB instance.
