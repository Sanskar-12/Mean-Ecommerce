import mongoose from "mongoose";

const connectToDB = async () => {
  try {
    console.log(process.env.MONGO_DB_URL);
    const { connection } = await mongoose.connect(process.env.MONGO_DB_URL);

    console.log(`Db connected at host: ${connection.host}`);
  } catch (error) {
    console.log(error);
  }
};

export default connectToDB;
