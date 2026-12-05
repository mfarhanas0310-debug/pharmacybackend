const mongoose = require('mongoose');

const MedicienSchema = mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    price : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    
})

const MedicienModel = mongoose.model('mediciens' , MedicienSchema);
module.exports = MedicienModel