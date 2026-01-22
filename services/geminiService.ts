
import { GoogleGenAI } from "@google/genai";
import { Listing, PriceAnalysis } from "../types";

// Always use new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateNegotiationScript = async (analysis: PriceAnalysis): Promise<string> => {
  const prompt = `
    你是一名资深的房产经纪人专家。
    请根据以下房源的竞争态势，为一线经纪人生成一段针对业主的【议价沟通话术】。
    
    房源信息：
    小区：${analysis.communityName}
    房号：${analysis.buildingInfo}
    我司挂牌价：${analysis.myPrice}万
    市场最低价：${analysis.marketMinPrice}万 (偏差: +${analysis.priceBias.toFixed(1)}%)
    市场均价：${analysis.marketAvgPrice}万
    
    竞品情况：
    ${analysis.competitors.map(c => `- ${c.platform}: ${c.price}万`).join('\n')}
    
    要求：
    1. 语气专业、诚恳，但不失紧迫感。
    2. 用数据说话，强调市场竞争激烈。
    3. 给出具体的建议调价区间。
    4. 字数控制在200字以内，适合微信发送或电话沟通。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "生成失败，请重试。";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI服务暂时不可用。";
  }
};

export const summarizeMarketTrend = async (listings: Listing[]): Promise<string> => {
  const recentChanges = listings.slice(0, 10).map(l => 
    `${l.communityName} ${l.layout} ${l.changeType === 2 ? '降价至' : l.changeType === 1 ? '新上' : '变动'} ${l.currentPrice}万`
  ).join('\n');

  const prompt = `
    你是一名房产数据分析师。根据以下最新的房源异动情报，简要分析当前的市场情绪（买方市场/卖方市场）和价格趋势。
    
    最新情报：
    ${recentChanges}
    
    要求：
    1. 简明扼要，100字以内。
    2. 提取核心关键词（如：降价潮、豪宅回暖等）。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "无法分析趋势。";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI分析服务暂时不可用。";
  }
};
