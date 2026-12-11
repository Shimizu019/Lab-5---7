# Lab 5 MongoDB

This folder contains the command script and written answers for the MongoDB laboratory.

## Files

- `lab5_commands.js` contains the commands for the database, queries, updates, aggregation, and index comparison.
- `lab5_answers.md` answers the three questions from the assignment.
- `expected_output_mockup.png` is an illustrative mockup, not evidence from a live MongoDB instance.

## Run

Connect `mongosh` to a MongoDB deployment, then run `load('Lab5/lab5_commands.js')` from the repository root. The script uses the `school` database and creates the `students` collection as needed. It does not drop or clear existing data. Run it once to avoid inserting duplicate student documents.

The assignment also requests screenshots of actual results for Steps 2-8 and the final check. Capture those from the running MongoDB shell; the mockup does not replace them.
