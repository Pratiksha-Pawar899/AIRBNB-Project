const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js");

const listingSchema = new Schema({
    title: {
        type:String,
        required: true,
    },
    description: String,

     image: {
        url: String,
        filename: String,
     },

     
      
      

        //  url:{
        //   type:String,
        // default: "https://unsplash.com/photos/a-tree-with-yellow-leaves-and-a-road-with-grass-and-trees-NdkgPAssA-U",
        //  set:(v) => v==="" ? 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?...' : v,
        //  }


      //  image:{
      //   type: String,
      //   default:"https://unsplash.com/photos/a-tree-with-yellow-leaves-and-a-road-with-grass-and-trees-NdkgPAssA-U",
      //    set:(v) => v==="" ? 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?...' : v,
      //  }


  
    
    
    price: Number,
    location: String,
    country: String,
    reviews: [
      {
        type: Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
    }
});

listingSchema.post("findOneAndDelete", async (listing) => {
   if(listing) {
    await Review.deleteMany({_id : {$in: listing.reviews}});
   }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;