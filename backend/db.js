const mongoose = require('mongoose');

const mongoURI = 'mongodb+srv://gofood:gofood@cluster0.ifxgh32.mongodb.net/gofoodmern?retryWrites=true&w=majority&appName=Cluster0'

const mongoDB =async()=>{
    await mongoose.connect(mongoURI,{useNewUrlParser:true},async(err,result)=>{
        if(err) console.log(ërror)
        else{
            console.log("connected");
            const feteched_data =  mongoose.connection.db.collection("Food_items");
            feteched_data.find({}).toArray(function(err,data){
                const foodCategory =  mongoose.connection.db.collection("foodCaregory");
                foodCategory.find({}).toArray(function(err,catData){
                    if(err) console.log(err);
                 else {
                    global.Food_items=data;
                    global.foodCaregory=catData;
                 }
                })
            })

        }
    });
}

module.exports = mongoDB;
