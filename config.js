/* 경기남부 영업 AX — 앱 설정
 * 여기 값은 모두 공개돼도 되는 값입니다. (비밀값은 Apps Script 스크립트 속성에만 둡니다)
 * apiUrl 이 비어 있으면 앱은 예시 데이터로 도는 미리보기 모드가 됩니다.
 */
self.AX_CONFIG = {
  // Apps Script 웹앱 URL (배포 > 웹 앱 URL, .../exec 로 끝남)
  apiUrl: 'https://script.google.com/macros/s/AKfycbyd9mXq-Iuq8fJCRfcy6wZYN8JhOxcySp3sCN_xbt6agAqJdqkYeXc4Fj4vs6Gp9wo/exec',

  // Firebase 콘솔 > 프로젝트 설정 > 일반 > 내 앱(웹) > SDK 설정의 firebaseConfig
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },

  // Firebase 콘솔 > 프로젝트 설정 > 클라우드 메시징 > 웹 푸시 인증서 > 키 쌍(공개 키)
  vapidKey: '',

  // 카카오 개발자 > 내 애플리케이션 > 앱 키 > JavaScript 키 (공개용, 도메인 제한으로 보호)
  kakaoJsKey: ''
};
