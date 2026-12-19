1. Setup the Qdrant Account
2. Create a cluster
3. Setup the project - empty repo
4. npm init
5. Create .env files and paste the QDRANT_API_KEY & QDRANT_HOST here
6. git init and add a gitignore files
7. Install the Qdrant client package @qdrant/js-client-rest
8. Connect to Qdrant Cloud.
9. npm i -d @types/node & add node type in tsconfig
10. Create a collection named "items" with vector size of 384 and cosine distance metric
11. Define menu items with name, description, price, and category. Map menu items to points for Qdrant upsert. Upsert points into the "items" collection in Qdrant.
12. Install dotenv and import "dotenv/config"; to Load environment variables from .env file
13. Perform a search query on the "items" collection using the provided query text
14. Log the search results, including item name, score, description, and price


