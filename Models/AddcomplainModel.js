const mongoose = require ("mongoose");

const AddcomplainSchema = mongoose.Schema({
    buyer_id : {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'users',
            default : null
    },

    complain : {
        type : String,
        required : true
    },
    
    reply: {
         type: String,
        default: ""
    },

    replyDate: {
         type: Date,
         default: null
    },

    complainStatus: {
        type: String,
        enum: ["Pending", "Replied"],
        default: "Pending"
}

})

const AddcomplainModel = mongoose.model('addcomplains' , AddcomplainSchema);
module.exports = AddcomplainModel