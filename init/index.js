const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js");

// mongodb coonection ✅
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
}

main()
  .then(() => {
    console.log("Connected To DB ✅");
  })
  .catch((err) => console.log(err));

const initDB = async () => {
  await Listing.deleteMany({});

  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "699f05f31e1feda1666809a7",
  }));
  
  await Listing.insertMany(initData.data);
  console.log("Data was Initialized");
};

initDB();
