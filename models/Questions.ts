import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        message: {
            type: String,
            required: true,
            trim: true,
        },
        image: {
            type: String, // store image URL or file path
            default: null,
        },
        link: {
            type: String, // optional external link
            default: null,
        },
    },
    { timestamps: true }
);

export default mongoose.models.Question ||
    mongoose.model("Question", QuestionSchema);
