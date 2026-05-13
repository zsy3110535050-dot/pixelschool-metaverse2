import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "app_name": "Persona Creator",
      "description": "Create your unique digital identity with skills and personality.",
      "create_avatar": "Start Creating",
      "enter_world": "Join Metaverse",
      "customize": "Persona Identity",
      "gender": "Gender",
      "hair": "Hair Style",
      "hair_color": "Hair Color",
      "outfit": "Outfit",
      "body_color": "Body Color",
      "major": "Major",
      "male": "Male",
      "female": "Female",
      "nonbinary": "Non-binary",
      "chat": "Chat",
      "trade": "Trade",
      "send": "Send",
      "type_message": "Type a message...",
      "username": "Username",
      "pairing": "Request Pairing",
      "languages": {
        "en": "English",
        "zh": "中文",
        "ko": "한국어"
      },
      "majors": {
        "cs": "Computer Science",
        "art": "Digital Art",
        "music": "Music",
        "business": "Business",
        "science": "Science"
      }
    }
  },
  zh: {
    translation: {
      "app_name": "角色人物形象创建",
      "description": "打造你独特的数字身份，展示专业、性格与技能。",
      "create_avatar": "开始创建",
      "enter_world": "进入元宇宙",
      "customize": "身份定型",
      "gender": "性别",
      "hair": "发型",
      "hair_color": "发色",
      "outfit": "服装",
      "body_color": "肤色/服装颜色",
      "major": "专业",
      "male": "男",
      "female": "女",
      "nonbinary": "非二元",
      "chat": "聊天",
      "trade": "交易",
      "send": "发送",
      "type_message": "输入消息...",
      "username": "用户名",
      "pairing": "申请配对",
      "languages": {
        "en": "English",
        "zh": "中文",
        "ko": "한국어"
      },
      "majors": {
        "cs": "计算机科学",
        "art": "数字艺术",
        "music": "音乐",
        "business": "商业",
        "science": "科学"
      }
    }
  },
  ko: {
    translation: {
      "app_name": "픽셀 학교 메타버스",
      "create_avatar": "아바타 생성",
      "enter_world": "월드 입장",
      "customize": "커스터마이징",
      "gender": "성별",
      "hair": "헤어스타일",
      "hair_color": "머리카락 색상",
      "outfit": "의상",
      "body_color": "의상 색상",
      "major": "전공",
      "male": "남성",
      "female": "여성",
      "nonbinary": "기타",
      "chat": "채팅",
      "trade": "교환",
      "send": "전송",
      "type_message": "메시지 입력...",
      "username": "사용자 이름",
      "pairing": "매칭 신청",
      "languages": {
        "en": "English",
        "zh": "中文",
        "ko": "한국어"
      },
      "majors": {
        "cs": "컴퓨터 공학",
        "art": "디지털 아트",
        "music": "음악",
        "business": "경영",
        "science": "과학"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
