
import { GoogleGenAI, Type } from "@google/genai";
import { DrawnCard, TarotReading } from "../types";

const API_KEY = process.env.API_KEY || '';

export const generateTarotReading = async (spreadName: string, drawnCards: DrawnCard[]): Promise<TarotReading> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `
    你是一位资深的塔罗占卜师。请根据以下抽出的卡牌和牌阵进行深度解读：
    牌阵名称: ${spreadName}
    卡牌信息:
    ${drawnCards.map((dc, i) => `- 位置 ${dc.position}: ${dc.card.name} (${dc.isReversed ? '逆位' : '正位'})`).join('\n')}

    请从神秘学、心理学和灵性角度提供洞察。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: '整体运势总结' },
            cardInterpretations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  position: { type: Type.STRING },
                  cardName: { type: Type.STRING },
                  meaning: { type: Type.STRING, description: '该位置下此牌的具体含义' }
                },
                required: ['position', 'cardName', 'meaning']
              }
            },
            advice: { type: Type.STRING, description: '给求问者的建议' }
          },
          required: ['summary', 'cardInterpretations', 'advice']
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Tarot reading error:", error);
    throw new Error("占卜失败，请稍后重试。");
  }
};
