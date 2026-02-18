import { connectDB } from "@/lib/mongodb";
import Question from "@/models/Questions";

export default async function InteractPage() {
    await connectDB();
    const questions = await Question.find().sort({ createdAt: -1 });

    return (
        <div>
            <h1 className="text-2xl mb-4">Viewer Questions</h1>

            {questions.map((q) => (
                <div key={q._id.toString()} className="mb-4 p-4 bg-gray-800 rounded">
                    <p className="font-semibold">{q.name}</p>
                    <p>{q.message}</p>
                </div>
            ))}
        </div>
    );
}
