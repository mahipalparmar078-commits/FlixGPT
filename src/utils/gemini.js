import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_KEY } from "./constants";

const API_KEY = GEMINI_KEY;

export const genAI = new GoogleGenerativeAI(API_KEY);
