require('dotenv').config();
const mongoose = require('mongoose');
const { MONGO_DB } = process.env || "mongodb+srv://nagarajansridhar48_db_user:3vzvzZaUXGojRvhE@cluster0.d2l1mkh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connect = async () => {
    try {
        await mongoose.connect(MONGO_DB);
        console.log("DB Connected");
    } catch (error) {
        console.log("DB Not Connected")
        console.log(error)
    }
};

module.exports = connect