import mongoose from "mongoose";

const schema = new mongoose.Schema(
    {
        name: {
            type: String,
            rquired: true
        },
        price: {
            type: Number,
            required: true
        },
        image: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
)

const model = mongoose.model("Produt", schema);

export default model;