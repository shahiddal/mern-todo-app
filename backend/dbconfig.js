import { MongoClient } from "mongodb";

const url =
  "mongodb+srv://dalshahid44_db_user:dal123@cluster0.zbmxigz.mongodb.net/?retryWrites=true&w=majority";

const dbName = "node-project";

export const collectionName = "todo";

const client = new MongoClient(url);

export const connection = async () => {
  await client.connect();
  return client.db(dbName);
};
