import { GoogleGenAI, Type } from "@google/genai";
import type { QuizQuestion } from '../types';

// Fix: Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Fix: Use a recommended model for basic text tasks.
const model = 'gemini-2.5-flash';

export const generateExplanation = async (topic: string): Promise<string> => {
  const prompt = `Với vai trò là một chuyên gia C#/.NET, hãy tạo một bài giải thích chi tiết và CỰC KỲ DỄ ĐỌC về chủ đề: "${topic}".
TOÀN BỘ NỘI DUNG PHẢI BẰNG TIẾNG VIỆT.

YÊU CẦU ĐỊNH DẠNG NGHIÊM NGẶT bằng Markdown như sau:
1.  **Tiêu đề:** Sử dụng heading level 2 (##) và 3 (###) để phân chia các phần một cách logic.
2.  **Nhấn mạnh:** **In đậm** tất cả các thuật ngữ, từ khóa quan trọng để người đọc dễ dàng nhận biết.
3.  **Liệt kê:** Sử dụng gạch đầu dòng (-) hoặc (*) cho các danh sách để trình bày thông tin một cách rõ ràng.
4.  **Ghi chú quan trọng:** Sử dụng blockquotes (>) để làm nổi bật các mẹo (tips), lưu ý hoặc cảnh báo quan trọng.
5.  **Ví dụ code:** Bọc tất cả các đoạn mã C# trong khối code có định danh ngôn ngữ ( \`\`\`csharp ).
6.  **Ngắn gọn:** Chia nội dung thành các đoạn văn ngắn (tối đa 2-3 câu mỗi đoạn), mỗi đoạn tập trung vào một ý duy nhất.
7.  **Phân tách đoạn (CỰC KỲ QUAN TRỌNG):** LUÔN LUÔN sử dụng một dòng trống (double line break) để phân tách các đoạn văn với nhau. Điều này đảm bảo nội dung được hiển thị đúng định dạng.

Mục tiêu là tạo ra một tài liệu có cấu trúc rõ ràng, thoáng đãng và dễ tiếp thu nhất có thể cho người chuẩn bị phỏng vấn.`;
  
  try {
    // Fix: Call the Gemini API to generate content for an explanation.
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
    });
    // Fix: Extract the text from the response.
    return response.text;
  } catch (error) {
    console.error("Error generating explanation:", error);
    return "Đã xảy ra lỗi khi tạo giải thích. Vui lòng thử lại.";
  }
};

export const generateQuiz = async (topic: string, count: number, difficulty: string): Promise<QuizQuestion[] | null> => {
    const prompt = `Tạo một bộ ${count} câu hỏi trắc nghiệm về chủ đề "${topic}" trong C# với độ khó "${difficulty}".
    TOÀN BỘ nội dung (câu hỏi, lựa chọn, đáp án, giải thích) phải bằng TIẾNG VIỆT.
    
    Yêu cầu:
    - Mỗi câu hỏi có 4 lựa chọn, chỉ một đáp án đúng.
    - Phần "explanation" phải CỰC KỲ ngắn gọn, súc tích, tập trung vào kiến thức cốt lõi giúp trả lời câu hỏi, không lan man.
    - Định dạng câu trả lời theo một mảng JSON.`;

    const quizSchema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                question: { type: Type.STRING, description: "Câu hỏi trắc nghiệm bằng tiếng Việt." },
                options: {
                    type: Type.ARRAY,
                    description: "Một mảng chứa 4 lựa chọn trả lời dạng chuỗi, bằng tiếng Việt.",
                    items: { type: Type.STRING }
                },
                correctAnswer: { type: Type.STRING, description: "Lựa chọn trả lời chính xác, bằng tiếng Việt." },
                explanation: { type: Type.STRING, description: "Giải thích cực kỳ ngắn gọn cho câu trả lời đúng, bằng tiếng Việt." }
            },
            required: ['question', 'options', 'correctAnswer', 'explanation']
        }
    };

    try {
        const response = await ai.models.generateContent({
            model,
            contents: [{ parts: [{ text: prompt }] }],
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const cleanedJson = jsonText.replace(/^```json\s*|```$/g, '');
        const quizData: QuizQuestion[] = JSON.parse(cleanedJson);
        
        if (!Array.isArray(quizData) || quizData.length === 0) {
            console.error("Invalid quiz data received from API: not an array or empty", quizData);
            return null;
        }

        // Basic validation
        for (const q of quizData) {
             if (q.options.length !== 4 || !q.options.includes(q.correctAnswer)) {
                console.error("Invalid question data in the array", q);
                // Attempt to recover if possible, or skip
                continue;
            }
        }

        return quizData;
    } catch (error) {
        console.error("Error generating quiz:", error);
        return null;
    }
};